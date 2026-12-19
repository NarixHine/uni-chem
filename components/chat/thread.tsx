'use client'

import { memo, useMemo, useState } from 'react'
import { Button, toast } from '@heroui/react'
import { CheckIcon, CopyIcon } from '@phosphor-icons/react'
import type { ChatStatus } from 'ai'
import { Markdown } from '@/components/markdown'
import Visualizer from '@/components/visualizer'
import { preprocessGlossary, type GlossaryEntry } from '@/lib/glossary'
import { splitBlocks, type Block } from '@/lib/chat/blocks'
import { messageImages, messageText, type TutorMessage } from '@/lib/chat/message'
import { Bubble, TypingBubble } from './bubble'

export interface ThreadProps {
    messages: TutorMessage[]
    status: ChatStatus
    onRetry: () => void
    /** Admins can copy an answer's raw source (to reuse in lessons). */
    canCopy: boolean
}

export function Thread({ messages, status, onRetry, canCopy }: ThreadProps) {
    const last = messages.at(-1)
    const streaming = status === 'streaming' || status === 'submitted'
    const awaitingAnswer = streaming && last?.role === 'user'

    return (
        <>
            {messages.map(message =>
                message.role === 'user' ? (
                    <Question key={message.id} message={message} />
                ) : (
                    <Answer
                        key={message.id}
                        message={message}
                        streaming={streaming && message === last}
                        canCopy={canCopy}
                    />
                ),
            )}
            {awaitingAnswer && <TypingBubble />}
            {(status === 'error' || (!streaming && last?.role === 'user')) && (
                <Button
                    variant='ghost'
                    size='sm'
                    onPress={onRetry}
                    className='-ml-3 self-start text-danger'
                >
                    {status === 'error' ? '回答失败，点按重试' : '重新回答'}
                </Button>
            )}
        </>
    )
}

const Question = memo(function Question({ message }: { message: TutorMessage }) {
    const text = messageText(message)
    const images = messageImages(message)
    return (
        <div className='flex flex-col items-end gap-0.5'>
            {images.map((image, i) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                    key={i}
                    src={image.url}
                    alt={image.filename ?? '图片'}
                    className='max-h-72 max-w-[70%] rounded-[18px] border border-border object-cover'
                />
            ))}
            {text && (
                <Bubble from='me' tail>
                    <p className='text-base leading-6.5 break-words whitespace-pre-wrap'>{text}</p>
                </Bubble>
            )}
        </div>
    )
})

const Answer = memo(function Answer({
    message,
    streaming,
    canCopy,
}: {
    message: TutorMessage
    streaming: boolean
    canCopy: boolean
}) {
    const text = messageText(message)
    const blocks = useMemo(() => withGlossary(splitBlocks(text)), [text])

    // Until the next bubble can be drawn, the typing dots stand in for it.
    const tail = blocks.at(-1)
    const pending = streaming && (!tail || tail.source === null)
    const drawn = blocks.filter(block => block.source !== null)
    const lastBubble = drawn.findLastIndex(block => block.kind !== 'quiz')

    return (
        <div className='flex flex-col items-start gap-0.5'>
            {drawn.map((block, i) => (
                <AnswerBlock
                    key={i}
                    kind={block.kind}
                    source={block.source ?? ''}
                    tail={!pending && i === lastBubble}
                />
            ))}
            {pending && <TypingBubble />}
            {!streaming && tail?.source === null && (
                <Bubble from='tutor' tail>这部分内容未生成完整。</Bubble>
            )}
            {canCopy && !streaming && text && <CopyButton text={text} />}
        </div>
    )
})

const AnswerBlock = memo(function AnswerBlock({
    kind,
    source,
    tail,
}: {
    kind: Block['kind']
    source: string
    tail: boolean
}) {
    switch (kind) {
        case 'text':
            return (
                <Bubble from='tutor' tail={tail}>
                    <div className='overflow-x-auto'>
                        <Markdown size='base' glossary={false} className='leading-6.5 [&_.katex-display>.katex]:w-auto! [&_.katex-display_.katex-html]:whitespace-normal! [&_.katex-display_.base]:leading-relaxed'>
                            {source}
                        </Markdown>
                    </div>
                </Bubble>
            )
        case 'diagram':
            return (
                <Bubble from='tutor' tail={tail} className='w-full px-2 py-1.5'>
                    <Diagram json={source} />
                </Bubble>
            )
        case 'quiz':
            return (
                <div className='my-2 w-full'>
                    <Markdown size='base' glossary={false}>
                        {source}
                    </Markdown>
                </div>
            )
    }
})

const TRANSPARENT = { backgroundColor: 'transparent' }

function Diagram({ json }: { json: string }) {
    const mol = useMemo(() => JSON.parse(json) as CDContent, [json])
    return <Visualizer mol={mol} canvasStyle={TRANSPARENT} />
}

/** Link each glossary term once per answer, on its first appearance. */
function withGlossary(blocks: Block[]): Block[] {
    const seen = new Set<GlossaryEntry>()
    return blocks.map(block =>
        block.kind === 'text' ? { ...block, source: preprocessGlossary(block.source, seen) } : block,
    )
}

function CopyButton({ text }: { text: string }) {
    const [copied, setCopied] = useState(false)
    return (
        <Button
            isIconOnly
            variant='ghost'
            size='sm'
            aria-label='复制原文'
            onPress={async () => {
                try {
                    await navigator.clipboard.writeText(text)
                    setCopied(true)
                    window.setTimeout(() => setCopied(false), 1500)
                } catch {
                    toast.danger('无法访问剪贴板')
                }
            }}
            className='mt-1 text-muted'
        >
            {copied ? <CheckIcon className='size-4' /> : <CopyIcon className='size-4' />}
        </Button>
    )
}
