import cn from 'cnfast'
import type { ReactNode } from 'react'

export interface BubbleProps {
    /** `me` sits right in the accent colour; `tutor` sits left in grey. */
    from: 'me' | 'tutor'
    /** Draw the tail: only the last bubble of a run has one. */
    tail?: boolean
    className?: string
    children: ReactNode
}

/**
 * A Messages-style bubble. The tail is drawn the way iMessage draws it: a
 * bubble-coloured block with a curved inner corner, carved by a second block
 * in the page background colour. Bubbles must therefore sit directly on
 * `bg-background`. Both blocks paint under the content (`isolate` + `-z-10`)
 * so the tail never covers text or a diagram.
 */
export function Bubble({ from, tail, className, children }: BubbleProps) {
    const me = from === 'me'
    return (
        <div
            className={cn(
                'relative isolate max-w-[85%] rounded-[18px] px-3.5 py-2',
                me ? 'self-end bg-accent text-white' : 'self-start bg-default text-foreground',
                className,
            )}
        >
            {children}
            {tail && (
                <>
                    <span
                        aria-hidden
                        className={cn(
                            'absolute bottom-0 -z-10 h-6 w-5',
                            me
                                ? '-right-1.75 rounded-bl-[16px_14px] bg-accent'
                                : '-left-1.75 rounded-br-[16px_14px] bg-default',
                        )}
                    />
                    <span
                        aria-hidden
                        className={cn(
                            'absolute bottom-0 -z-10 h-6 w-6.5 bg-background',
                            me ? '-right-6.5 rounded-bl-[10px]' : '-left-6.5 rounded-br-[10px]',
                        )}
                    />
                </>
            )}
        </div>
    )
}

/** Three pulsing dots in a tutor bubble, shown while an answer is on its way. */
export function TypingBubble() {
    return (
        <Bubble from='tutor' tail className='flex h-9 items-center gap-1 px-3.5'>
            <span className='sr-only'>正在回答</span>
            {[0, 160, 320].map(delay => (
                <span
                    key={delay}
                    aria-hidden
                    className='size-2 animate-[typing_1.2s_ease-in-out_infinite] rounded-full bg-muted'
                    style={{ animationDelay: `${delay}ms` }}
                />
            ))}
        </Bubble>
    )
}
