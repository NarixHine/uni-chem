'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { AlertDialog, Button, Dropdown, Input, Label, toast } from '@heroui/react'
import { DotsThreeIcon, NotePencilIcon } from '@phosphor-icons/react'
import cn from 'cnfast'
import { deleteConversation, renameConversation } from '@/service/conversations'
import type { ConversationSummary } from '@/db/conversations'
import { useConversations } from './conversations'

/**
 * The conversation list, Messages-style: the site wordmark (home) and a
 * compose button on top, conversations newest first below. Shared by the
 * desktop sidebar and the mobile drawer; `onNavigate` lets the drawer close.
 */
export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
    const router = useRouter()
    const { conversations } = useConversations()
    const activeId = useParams<{ id?: string }>().id

    return (
        <nav aria-label='对话' className='flex h-full flex-col'>
            <div className='flex h-17 shrink-0 items-center justify-between pr-2 pl-5'>
                <Link href='/' className='font-serif text-2xl tracking-tight'>
                    亲<span className='text-blue-400'>民</span>反应
                </Link>
                <Button
                    isIconOnly
                    variant='ghost'
                    aria-label='新对话'
                    onPress={() => {
                        onNavigate?.()
                        router.push('/engage')
                    }}
                    className='rounded-full'
                >
                    <NotePencilIcon className='size-5' />
                </Button>
            </div>
            <ul className='flex-1 overflow-y-auto px-2 pb-4'>
                {conversations.map(conversation => (
                    <li key={conversation.id}>
                        <Item
                            conversation={conversation}
                            active={conversation.id === activeId}
                            onNavigate={onNavigate}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    )
}

function Item({
    conversation: { id, title },
    active,
    onNavigate,
}: {
    conversation: ConversationSummary
    active: boolean
    onNavigate?: () => void
}) {
    const router = useRouter()
    const { rename, remove } = useConversations()
    const [editing, setEditing] = useState(false)
    const [confirming, setConfirming] = useState(false)

    // Both edits apply at once and roll back if the server refuses them.
    const commitRename = async (next: string) => {
        setEditing(false)
        const trimmed = next.trim()
        if (!trimmed || trimmed === title) return
        rename(id, trimmed)
        const result = await renameConversation({ id, title: trimmed }).catch(() => null)
        if (!result?.data) {
            rename(id, title)
            toast.danger('重命名失败')
        }
    }

    const confirmDelete = async () => {
        const restore = remove(id)
        if (active) router.replace('/engage')
        const result = await deleteConversation({ id }).catch(() => null)
        if (!result?.data) {
            restore()
            toast.danger('删除失败')
        }
    }

    if (editing) {
        return <RenameField initial={title} onDone={commitRename} />
    }

    return (
        <div
            className={cn(
                'group relative flex h-10 items-center rounded-xl transition-colors',
                active ? 'bg-default' : 'hover:bg-default/60',
            )}
        >
            <Link
                href={`/engage/${id}`}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className='min-w-0 flex-1 truncate py-2 pr-9 pl-3 text-[15px]'
            >
                {title}
            </Link>
            <Dropdown>
                <Button
                    isIconOnly
                    size='sm'
                    variant='ghost'
                    aria-label='更多操作'
                    className={cn(
                        'absolute right-1 size-8 rounded-lg text-muted opacity-0 group-hover:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100 pointer-coarse:opacity-100',
                        active && 'opacity-100',
                    )}
                >
                    <DotsThreeIcon className='size-5' weight='bold' />
                </Button>
                <Dropdown.Popover placement='bottom end'>
                    <Dropdown.Menu
                        onAction={key => (key === 'rename' ? setEditing(true) : setConfirming(true))}
                    >
                        <Dropdown.Item id='rename' textValue='重命名'>
                            <Label>重命名</Label>
                        </Dropdown.Item>
                        <Dropdown.Item id='delete' textValue='删除' variant='danger'>
                            <Label>删除</Label>
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown.Popover>
            </Dropdown>
            <AlertDialog.Backdrop isOpen={confirming} onOpenChange={setConfirming}>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className='sm:max-w-sm'>
                        <AlertDialog.Header>
                            <AlertDialog.Heading>删除这个对话？</AlertDialog.Heading>
                        </AlertDialog.Header>
                        <AlertDialog.Body>
                            <p>「{title}」将被永久删除。</p>
                        </AlertDialog.Body>
                        <AlertDialog.Footer>
                            <Button slot='close' variant='tertiary'>
                                取消
                            </Button>
                            <Button slot='close' variant='danger' onPress={confirmDelete}>
                                删除
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </div>
    )
}

/** Inline title editor: Enter or leaving the field saves, Escape cancels. */
function RenameField({ initial, onDone }: { initial: string; onDone: (title: string) => void }) {
    const done = useRef(false)
    const finish = (title: string) => {
        if (done.current) return
        done.current = true
        onDone(title)
    }
    return (
        <Input
            autoFocus
            defaultValue={initial}
            maxLength={120}
            aria-label='对话名称'
            onFocus={e => e.currentTarget.select()}
            onBlur={e => finish(e.currentTarget.value)}
            onKeyDown={e => {
                if (e.nativeEvent.isComposing) return
                if (e.key === 'Enter') finish(e.currentTarget.value)
                if (e.key === 'Escape') finish(initial)
            }}
            className='h-10 w-full rounded-xl px-3 text-[15px]'
        />
    )
}
