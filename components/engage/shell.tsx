'use client'

import type { ReactNode } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button, Drawer, useOverlayState } from '@heroui/react'
import { NotePencilIcon, SidebarSimpleIcon } from '@phosphor-icons/react'
import type { ConversationSummary } from '@/db/conversations'
import { ConversationsProvider, useConversations } from './conversations'
import { Sidebar } from './sidebar'

/**
 * The tutoring app frame. Wide screens show the conversation list beside the
 * conversation, like Messages on the Mac; narrow screens show a header with
 * the conversation's title, the list one tap away in a drawer.
 */
export function EngageShell({
    initial,
    isAdmin,
    children,
}: {
    initial: ConversationSummary[]
    isAdmin: boolean
    children: ReactNode
}) {
    return (
        <ConversationsProvider initial={initial} isAdmin={isAdmin}>
            <div data-tutor className='flex min-h-dvh bg-background [--background:white] dark:[--background:oklch(12%_0.005_285.823)]'>
                <aside className='sticky top-0 hidden h-dvh w-68 shrink-0 border-r border-border pb-24 rail:block'>
                    <Sidebar />
                </aside>
                <div className='flex min-w-0 flex-1 flex-col'>
                    <MobileHeader />
                    {children}
                </div>
            </div>
        </ConversationsProvider>
    )
}

function MobileHeader() {
    const router = useRouter()
    const drawer = useOverlayState()
    const { conversations } = useConversations()
    const activeId = useParams<{ id?: string }>().id
    const title = conversations.find(c => c.id === activeId)?.title ?? 'AI 助教'

    return (
        <header className='sticky top-0 z-30 grid h-12 grid-cols-[2.5rem_1fr_2.5rem] items-center border-b border-border bg-background/85 px-1 backdrop-blur-xl rail:hidden'>
            <Drawer state={drawer}>
                <Button isIconOnly variant='ghost' aria-label='对话列表' className='rounded-full'>
                    <SidebarSimpleIcon className='size-5' />
                </Button>
                <Drawer.Backdrop>
                    <Drawer.Content placement='left'>
                        <Drawer.Dialog aria-label='对话列表' className='w-[85vw] max-w-80 bg-white dark:bg-background p-0 pt-[env(safe-area-inset-top)]'>
                            <Sidebar onNavigate={drawer.close} />
                        </Drawer.Dialog>
                    </Drawer.Content>
                </Drawer.Backdrop>
            </Drawer>
            <div className='truncate text-center text-[15px] font-medium'>{title}</div>
            <Button
                isIconOnly
                variant='ghost'
                aria-label='新对话'
                onPress={() => router.push('/engage')}
                className='rounded-full'
            >
                <NotePencilIcon className='size-5' />
            </Button>
        </header>
    )
}
