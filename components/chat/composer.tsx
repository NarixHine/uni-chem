'use client'

import { useCallback, useRef, useState, type ClipboardEvent, type DragEvent, type KeyboardEvent } from 'react'
import { Button, TextArea, toast } from '@heroui/react'
import { ArrowUpIcon, PlusIcon, StopIcon, XIcon } from '@phosphor-icons/react'
import type { FileUIPart } from 'ai'
import { MAX_IMAGE_BYTES } from '@/lib/chat/message'
import { imagesToParts } from './images'

export interface Draft {
    text: string
    files: FileUIPart[]
}

export interface ComposerProps {
    onSend: (draft: Draft) => void
    /** An answer is streaming: sending waits, the send button stops it. */
    busy?: boolean
    onStop?: () => void
}

/**
 * The message field: a Messages-style capsule that grows with its text and
 * holds image attachments (picked, pasted or dropped) above the text.
 *
 * Enter sends and Shift+Enter breaks the line; on touch screens Enter always
 * breaks the line and the send button sends, as on a phone keyboard. The
 * field stays editable while an answer streams so the next question can be
 * drafted.
 */
export function Composer({ onSend, busy = false, onStop }: ComposerProps) {
    const [text, setText] = useState('')
    const [files, setFiles] = useState<FileUIPart[]>([])
    const fieldRef = useRef<HTMLTextAreaElement | null>(null)
    const pickerRef = useRef<HTMLInputElement>(null)

    const [processing, setProcessing] = useState(false)
    const canSend = !processing && !busy && (text.trim().length > 0 || files.length > 0)

    // Focus on arrival where a hardware keyboard is likely; never pop the
    // on-screen keyboard uninvited.
    const attachField = useCallback((el: HTMLTextAreaElement | null) => {
        fieldRef.current = el
        if (el && window.matchMedia('(pointer: fine)').matches) el.focus()
    }, [])

    const addFiles = async (list: Iterable<File>) => {
        if (processing) return
        const all = Array.from(list)
        if (all.length + files.length > 4) {
            toast.warning('一次最多添加 4 张图片')
            return
        }
        setProcessing(true)
        try {
            const parts = await imagesToParts(all)
            if (parts.length < all.length) toast.warning('部分图片无法读取')
            const next = [...files, ...parts]
            if (next.reduce((size, file) => size + file.url.length, 0) > MAX_IMAGE_BYTES) {
                toast.warning('图片太大，请裁剪后再试')
                return
            }
            setFiles(next)
        } finally {
            setProcessing(false)
        }
    }

    const send = () => {
        if (!canSend) return
        onSend({ text: text.trim(), files })
        setText('')
        setFiles([])
        if (fieldRef.current) fieldRef.current.style.height = ''
    }

    const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return
        if (window.matchMedia('(pointer: coarse)').matches) return
        e.preventDefault()
        send()
    }

    const onPaste = (e: ClipboardEvent<HTMLTextAreaElement>) => {
        if (e.clipboardData.files.length === 0) return
        e.preventDefault()
        void addFiles(e.clipboardData.files)
    }

    const onDrop = (e: DragEvent<HTMLFormElement>) => {
        if (e.dataTransfer.files.length === 0) return
        e.preventDefault()
        void addFiles(e.dataTransfer.files)
    }

    return (
        <form
            onSubmit={e => {
                e.preventDefault()
                send()
            }}
            onDragOver={e => e.dataTransfer.types.includes('Files') && e.preventDefault()}
            onDrop={onDrop}
            className='flex items-end gap-2'
        >
            <Button
                isIconOnly
                variant='secondary'
                aria-label='添加图片'
                isPending={processing}
                onPress={() => pickerRef.current?.click()}
                className='size-11 shrink-0 rounded-full'
            >
                <PlusIcon className='size-4.5' weight='bold' />
            </Button>
            <input
                ref={pickerRef}
                type='file'
                accept='image/*'
                multiple
                hidden
                onChange={e => {
                    if (e.target.files) void addFiles(e.target.files)
                    e.target.value = ''
                }}
            />

            <div className='flex min-w-0 flex-1 flex-col rounded-[23px] border border-border bg-surface transition-colors focus-within:border-foreground/35'>
                {files.length > 0 && (
                    <div className='flex gap-2 overflow-x-auto px-2 pt-2'>
                        {files.map((file, i) => (
                            <div key={i} className='relative size-16 shrink-0'>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={file.url}
                                    alt={file.filename ?? ''}
                                    className='size-full rounded-xl object-cover'
                                />
                                <button
                                    type='button'
                                    aria-label='移除图片'
                                    disabled={processing}
                                    onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))}
                                    className='absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-foreground/70 text-background'
                                >
                                    <XIcon className='size-3' weight='bold' />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                <div className='flex items-end'>
                    <TextArea
                        ref={attachField}
                        aria-label='问题'
                        rows={1}
                        value={text}
                        placeholder='写下问题，或粘贴题目截图'
                        onChange={e => {
                            setText(e.target.value)
                            e.target.style.height = 'auto'
                            e.target.style.height = `${e.target.scrollHeight}px`
                        }}
                        onKeyDown={onKeyDown}
                        onPaste={onPaste}
                        className='max-h-48 min-h-11 min-w-0 flex-1 resize-none rounded-none border-0 bg-transparent py-2.75 pr-1 pl-4 text-base leading-5.5 shadow-none outline-none focus-visible:ring-0'
                    />
                    {busy ? (
                        <Button
                            isIconOnly
                            aria-label='停止'
                            onPress={onStop}
                            className='m-1.5 size-8 shrink-0 rounded-full'
                        >
                            <StopIcon className='size-3' weight='fill' />
                        </Button>
                    ) : (
                        <Button
                            type='submit'
                            isIconOnly
                            aria-label='发送'
                            isDisabled={!canSend}
                            className='m-1.5 size-8 shrink-0 rounded-full'
                        >
                            <ArrowUpIcon className='size-4' weight='bold' />
                        </Button>
                    )}
                </div>
            </div>
        </form>
    )
}
