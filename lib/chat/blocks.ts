import { repairPartialJson } from './stream-repair'

/**
 * One bubble's worth of an assistant answer.
 *
 * - `text`: a paragraph of flavored Markdown (math, `<ce>` colour tags).
 * - `diagram`: valid ChemDoodle JSON; `null` while it is still too incomplete
 *   to draw.
 * - `quiz`: the raw `|||` fence, rendered by the Markdown quiz pipeline;
 *   `null` until the closing fence arrives.
 *
 * Sources are strings so a rendered block can be memoized by value while
 * later blocks stream in.
 */
export type Block =
    | { kind: 'text'; source: string }
    | { kind: 'diagram' | 'quiz'; source: string | null }

/** A `:::` (diagram) or `|||` (quiz) fence opening at the start of a line. */
const FENCE_OPENER = /(?:^|\n)(:::|\|\|\|)[^\n]*\n?/g

/**
 * Split an assistant answer into bubbles: one per paragraph, diagram or quiz.
 *
 * Safe on a partial stream: a trailing diagram whose JSON is still arriving is
 * structurally completed so the molecule draws as it grows, and an unclosed
 * quiz is held back instead of leaking its raw fence. A diagram whose JSON is
 * malformed once the stream is complete is dropped rather than crashing the
 * whole message.
 */
export function splitBlocks(text: string): Block[] {
    const blocks: Block[] = []
    let cursor = 0

    while (cursor < text.length) {
        FENCE_OPENER.lastIndex = cursor
        const opener = FENCE_OPENER.exec(text)
        if (!opener) {
            blocks.push(...paragraphs(text.slice(cursor)))
            break
        }
        blocks.push(...paragraphs(text.slice(cursor, opener.index)))

        const fence = opener[1]
        const start = opener.index + (text[opener.index] === '\n' ? 1 : 0)
        const bodyStart = opener.index + opener[0].length
        const close = text.indexOf(fence, bodyStart)
        const body = close === -1 ? text.slice(bodyStart) : text.slice(bodyStart, close)

        if (fence === ':::') {
            const json = validJson(close === -1 ? repairPartialJson(body) : body.trim())
            if (json || close === -1) blocks.push({ kind: 'diagram', source: json })
        } else {
            blocks.push({ kind: 'quiz', source: close === -1 ? null : text.slice(start, close + 3) })
        }

        if (close === -1) break
        cursor = close + fence.length
    }

    return blocks
}

/** Blank-line separated paragraphs, keeping `$$` display math intact. */
function paragraphs(segment: string): Block[] {
    const result: Block[] = []
    let pending = ''
    for (const chunk of segment.split(/\n\s*\n/)) {
        pending = pending ? `${pending}\n\n${chunk}` : chunk
        if ((pending.match(/\$\$/g)?.length ?? 0) % 2 === 1) continue
        if (pending.trim()) result.push({ kind: 'text', source: pending.trim() })
        pending = ''
    }
    if (pending.trim()) result.push({ kind: 'text', source: pending.trim() })
    return result
}

/** `json` if it parses to an object, else `null`. */
function validJson(json: string | null): string | null {
    if (!json) return null
    try {
        const value = JSON.parse(json)
        return value && typeof value === 'object' ? json : null
    } catch {
        return null
    }
}
