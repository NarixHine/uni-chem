'use client'

import { use, useState, type ReactNode } from 'react'
import { notFound, useRouter } from 'next/navigation'
import { useChat, type Chat } from '@ai-sdk/react'
import { generateId } from 'ai'
import { Button } from '@heroui/react'
import { ArrowDownIcon } from '@phosphor-icons/react'
import { useConversations } from '@/components/engage/conversations'
import { draftTitle, type TutorMessage } from '@/lib/chat/message'
import { Composer, type Draft } from './composer'
import { Thread } from './thread'
import { useStickToBottom } from './use-stick-to-bottom'

/**
 * An existing conversation. Reuses the live chat when this tab already has
 * one (e.g. it is still streaming), otherwise starts from the stored
 * transcript, which is only awaited in that case.
 */
export function StoredConversation({
    id,
    messages,
}: {
    id: string
    messages: Promise<TutorMessage[] | null>
}) {
    const { peekChat, chatFor } = useConversations()
    const chat = peekChat(id) ?? chatFor(id, use(messages) ?? notFound())
    return <Conversation chat={chat} />
}

/**
 * A blank conversation. The first message picks an id, starts streaming
 * straight away, and moves the URL to the new conversation; the thread is
 * shown in place so nothing waits on the navigation.
 */
export function NewConversation() {
    const router = useRouter()
    const { chatFor, touch } = useConversations()
    const [chat, setChat] = useState<Chat<TutorMessage> | null>(null)

    if (chat) return <Conversation chat={chat} />

    const start = (draft: Draft) => {
        const next = chatFor(generateId())
        touch(next.id, draftTitle(draft.text))
        void next.sendMessage(toMessage(draft))
        setChat(next)
        router.push(`/engage/${next.id}`)
    }

    return (
        <main className='mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 pt-8 pb-[calc(4.5rem+max(1.5rem,env(safe-area-inset-bottom)))] rail:pb-[12vh]'>
            <div className='mb-8 text-center [@media(max-height:480px)]:hidden'>
                <h1 className='font-serif text-[clamp(2.5rem,10vw,4rem)] leading-none tracking-tight italic'>
                    Engage with <span className='text-blue-400'>AI</span>
                </h1>
                <p className='mt-3 font-serif text-lg tracking-tight text-muted'>
                    画出分子结构，讲清反应机理。
                </p>
            </div>
            <Composer onSend={start} />
        </main>
    )
}

function Conversation({ chat }: { chat: Chat<TutorMessage> }) {
    const { messages, status, sendMessage, stop, regenerate } = useChat({ chat, throttle: 50 })
    const { touch, isAdmin } = useConversations()
    const { threadRef, atBottom, pin } = useStickToBottom()

    const onSend = (draft: Draft) => {
        touch(chat.id, draftTitle(draft.text))
        pin()
        void sendMessage(toMessage(draft))
    }

    return (
        <Layout
            threadRef={threadRef}
            composer={
                <>
                    {!atBottom && (
                        <Button
                            isIconOnly
                            variant='secondary'
                            aria-label='回到最新'
                            onPress={pin}
                            className='absolute -top-8 left-1/2 size-9 -translate-x-1/2 rounded-full border border-border bg-surface'
                        >
                            <ArrowDownIcon className='size-4' weight='bold' />
                        </Button>
                    )}
                    <Composer
                        onSend={onSend}
                        busy={status === 'submitted' || status === 'streaming'}
                        onStop={stop}
                    />
                </>
            }
        >
            <Thread
                messages={messages}
                status={status}
                onRetry={() => void regenerate()}
                canCopy={isAdmin}
            />
        </Layout>
    )
}

function toMessage({ text, files }: Draft) {
    if (!text) return { files }
    return files.length > 0 ? { text, files } : { text }
}

/**
 * The page column: content scrolls with the window, the composer stays
 * docked at the bottom over a fade so bubbles slide beneath it.
 */
function Layout({
    children,
    composer,
    threadRef,
}: {
    children: ReactNode
    composer: ReactNode
    threadRef: (el: HTMLElement | null) => void
}) {
    return (
        <div className='flex min-w-0 flex-1 flex-col'>
            <div
                ref={threadRef}
                className='mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 overflow-x-clip px-4 pt-6 pb-4'
            >
                {children}
            </div>
            <div className='sticky bottom-0 bg-linear-to-t from-background from-70% to-transparent pt-6 pb-[calc(4.5rem+max(1.5rem,env(safe-area-inset-bottom)))] rail:pb-5'>
                <div className='relative mx-auto w-full max-w-2xl px-3'>{composer}</div>
            </div>
        </div>
    )
}
