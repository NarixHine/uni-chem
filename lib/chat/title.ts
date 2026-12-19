import { convertToModelMessages, generateText } from 'ai'
import { TITLE_MODEL } from './model'
import type { TutorMessage } from './message'

const TITLE_INSTRUCTIONS = `
You generate a concise conversation title (max 6 words; max 11 Chinese characters) from a chemistry student's opening message.
Rules:
- Reply with ONLY the title text. No quotes, no trailing punctuation, no explanation.
- Use the same language as the user's message (Chinese if they wrote Chinese).
- Capture the core topic, not a verbatim copy of the question.
- If the user only sent an image, describe its chemistry subject concisely (e.g. "反应机理图示").
- Never prefix with "Title:" or similar.
`.trim()

/**
 * Title a conversation from its opening user message (text and/or images).
 * Returns `null` when the model call fails, so the draft title stays.
 */
export async function generateConversationTitle(opening: TutorMessage): Promise<string | null> {
    try {
        const [message] = await convertToModelMessages([opening])
        if (!message) return null
        const { text } = await generateText({
            model: TITLE_MODEL,
            reasoning: 'none',
            instructions: TITLE_INSTRUCTIONS,
            messages: [message],
        })
        const title = text.trim().replace(/^["'`「]|["'`」]$/g, '').trim()
        return title ? title.slice(0, 120) : null
    } catch (error) {
        console.error('Title generation failed:', error)
        return null
    }
}
