'use client'

import { createContext, use, useState, type ReactNode } from 'react'
import { Chat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import type { ConversationSummary } from '@/db/conversations'
import type { TutorMessage } from '@/lib/chat/message'

/** Sends only the message to answer; the server owns the transcript. */
const transport = new DefaultChatTransport<TutorMessage>({
    api: '/api/chat',
    prepareSendMessagesRequest: ({ id, messages }) => ({
        body: { id, message: messages.at(-1) },
    }),
})

interface ConversationsValue {
    conversations: ConversationSummary[]
    isAdmin: boolean
    /** The live chat for a conversation, created from `messages` on first use. */
    chatFor: (id: string, messages?: TutorMessage[]) => Chat<TutorMessage>
    /** The live chat for a conversation, if this tab has one. */
    peekChat: (id: string) => Chat<TutorMessage> | undefined
    /** Move a conversation to the top, adding it with `title` if it is new. */
    touch: (id: string, title: string) => void
    rename: (id: string, title: string) => void
    /** Remove a conversation; returns a function that puts it back. */
    remove: (id: string) => () => void
}

const ConversationsContext = createContext<ConversationsValue | null>(null)

/**
 * Client state shared by the sidebar, the mobile header and every
 * conversation: the conversation list, and one `Chat` per conversation.
 *
 * Chats outlive navigation, so an answer keeps streaming while the student
 * opens another conversation, and a new conversation streams from the moment
 * it is sent rather than after its page loads.
 */
export function ConversationsProvider({
    initial,
    isAdmin,
    children,
}: {
    initial: ConversationSummary[]
    isAdmin: boolean
    children: ReactNode
}) {
    const [conversations, setConversations] = useState(initial)
    const [chats] = useState(() => new Map<string, Chat<TutorMessage>>())

    const rename = (id: string, title: string) =>
        setConversations(list => list.map(c => (c.id === id ? { ...c, title } : c)))

    const value: ConversationsValue = {
        conversations,
        isAdmin,
        chatFor: (id, messages = []) => {
            let chat = chats.get(id)
            if (!chat) {
                chat = new Chat<TutorMessage>({
                    id,
                    messages,
                    transport,
                    onData: part => {
                        if (part.type === 'data-title') rename(id, part.data)
                    },
                })
                chats.set(id, chat)
            }
            return chat
        },
        peekChat: id => chats.get(id),
        touch: (id, title) =>
            setConversations(list => [
                list.find(c => c.id === id) ?? { id, title },
                ...list.filter(c => c.id !== id),
            ]),
        rename,
        remove: id => {
            const index = conversations.findIndex(c => c.id === id)
            const removed = conversations[index]
            const chat = chats.get(id)
            void chat?.stop()
            chats.delete(id)
            setConversations(list => list.filter(c => c.id !== id))
            return () => {
                if (!removed) return
                if (chat) chats.set(id, chat)
                setConversations(list => list.toSpliced(index, 0, removed))
            }
        },
    }

    return <ConversationsContext value={value}>{children}</ConversationsContext>
}

export function useConversations(): ConversationsValue {
    const value = use(ConversationsContext)
    if (!value) throw new Error('useConversations must be used within <ConversationsProvider>')
    return value
}
