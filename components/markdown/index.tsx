import { Markdown as MarkdownToJSX } from 'markdown-to-jsx/react'
import type { HTMLAttributes } from 'react'
import cn from 'cnfast'
import { preprocessGlossary } from '@/lib/glossary'
import { Glance } from '../glance/glance'
import { FLAVOR_OVERRIDES, preprocessFlavor } from './flavor'

export type MarkdownProps = {
    children: string
    /**
     * When `true` (default), glossary terms in the raw source are wrapped with
     * `<glance>` components. Disable for contexts that should not produce
     * glossary overlays (e.g. already-extracted definitions).
     */
    glossary?: boolean
    /** Typographic scale: `lg` for articles (default), `base` for chat bubbles. */
    size?: 'base' | 'lg'
} & HTMLAttributes<HTMLDivElement>

export function Markdown({
    children: content,
    className,
    glossary = true,
    size = 'lg',
    ...props
}: MarkdownProps) {
    let result = glossary ? preprocessGlossary(content) : content
    result = preprocessFlavor(result)

    return (
        <div
            className={cn(
                'prose dark:prose-invert',
                size === 'lg' ? 'prose-lg' : 'prose-base',
                'prose-blockquote:prose-p:before:content-none prose-blockquote:prose-p:after:content-none prose-blockquote:not-italic',
                className,
            )}
            {...props}
        >
            <MarkdownToJSX
                options={{
                    overrides: {
                        ...FLAVOR_OVERRIDES,
                        glance: { component: Glance },
                    },
                }}
            >
                {result}
            </MarkdownToJSX>
        </div>
    )
}
