import {
    consumeStream,
    convertToModelMessages,
    createIdGenerator,
    createUIMessageStream,
    createUIMessageStreamResponse,
    streamText,
    toUIMessageStream,
    validateUIMessages,
} from 'ai'
import { headers } from 'next/headers'
import { after } from 'next/server'
import { requestSchema } from '@/lib/chat/request'
import { auth } from '@/lib/auth'
import { CHAT_MODEL } from '@/lib/chat/model'
import { CONVERSE_SYSTEM_PROMPT } from '@/lib/prompts/converse'
import { generateConversationTitle } from '@/lib/chat/title'
import { draftTitle, messageText, type TutorMessage } from '@/lib/chat/message'
import { claimConversation, renameConversation, saveMessages } from '@/db/conversations'

const generateMessageId = createIdGenerator({ prefix: 'msg', size: 16 })

/**
 * Answers one user turn. The transcript lives on the server: the client sends
 * only the message to answer, history is loaded from the database, and the
 * answer is saved up to the point where generation stops.
 */
export async function POST(req: Request) {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session) return new Response('Unauthorized', { status: 401 })

    const body = requestSchema.safeParse(await req.json().catch(() => null))
    if (!body.success) return new Response('Bad request', { status: 400 })

    const userId = session.user.id
    const { id, message } = body.data

    const draft = draftTitle(messageText(message))
    const row = await claimConversation(userId, id, draft)
    if (!row) return new Response('Not found', { status: 404 })

    const history = row.messages
    // Only the latest question can be retried.
    const retryAt = history.findIndex(m => m.id === message.id)
    if (retryAt !== -1 && retryAt !== history.findLastIndex(m => m.role === 'user')) {
        return new Response('Conversation changed', { status: 409 })
    }
    let messages: TutorMessage[]
    try {
        messages = await validateUIMessages<TutorMessage>({
            messages: [...(retryAt === -1 ? history : history.slice(0, retryAt)), message],
        })
    } catch {
        return new Response('Bad request', { status: 400 })
    }

    // Persist the question up front so it survives a failed answer.
    if (!(await saveMessages(userId, id, messages, row.content))) {
        return new Response('Conversation changed', { status: 409 })
    }
    const isOpening = !messages.some(m => m.role === 'assistant')

    const stream = createUIMessageStream<TutorMessage>({
        originalMessages: messages,
        generateId: generateMessageId,
        execute: async ({ writer }) => {
            const result = streamText({
                model: CHAT_MODEL,
                abortSignal: req.signal,
                instructions: CONVERSE_SYSTEM_PROMPT,
                messages: await convertToModelMessages(messages),
                reasoning: 'medium',
            })
            writer.merge(toUIMessageStream({ stream: result.stream, sendReasoning: false }))

            if (!isOpening) return
            const title = await generateConversationTitle(message)
            if (title && (await renameConversation(userId, id, title, draft))) {
                writer.write({ type: 'data-title', data: title, transient: true })
            }
        },
        onEnd: async ({ messages: completed, responseMessage }) => {
            if (messageText(responseMessage).trim()) {
                await saveMessages(userId, id, completed, messages)
            }
        },
    })

    return createUIMessageStreamResponse({
        stream,
        // Drain the final events so an interrupted answer can still be saved.
        consumeSseStream: ({ stream }) => after(consumeStream({ stream })),
    })
}
