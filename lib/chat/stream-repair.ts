/**
 * Structural repair for partially-streamed JSON.
 *
 * A diagram's ChemDoodle JSON arrives token by token. To draw the molecule as
 * it grows, the incomplete JSON is closed off structurally: open strings,
 * objects and arrays are terminated and dangling commas, colons and bare keys
 * are trimmed. See `splitBlocks` in `./blocks`.
 */

/** Complete one candidate: append closers + clean dangling punctuation. */
function complete(input: string): string {
    let inString = false
    let escape = false
    const stack: Array<'{' | '[' | '('> = []

    for (let i = 0; i < input.length; i++) {
        const ch = input[i]

        if (inString) {
            if (escape) escape = false
            else if (ch === '\\') escape = true
            else if (ch === '"') inString = false
            continue
        }

        if (ch === '"') inString = true
        else if (ch === '{' || ch === '[' || ch === '(') stack.push(ch)
        else if (ch === '}' || ch === ']' || ch === ')') {
            const opener = ch === '}' ? '{' : ch === ']' ? '[' : '('
            for (let j = stack.length - 1; j >= 0; j--) {
                if (stack[j] === opener) stack.length = j
                break
            }
        }
    }

    // A trailing `\` would escape the closing quote we add — drop it.
    let out = input
    if (escape && out.endsWith('\\')) out = out.slice(0, -1)
    if (inString) out += '"'

    // Close any still-open containers, innermost first.
    let suffix = ''
    for (let j = stack.length - 1; j >= 0; j--) {
        const opener = stack[j]
        suffix += opener === '{' ? '}' : opener === '[' ? ']' : ')'
    }
    out += suffix

    // Clean dangling punctuation left adjacent to the synthesized closers:
    //   trailing comma  → `{"a":1,}`  / `[1,2,]`
    //   dangling colon  → `{"a":}`    / `[1,:]`
    //   bare object key → `{"a":1,"k"}` / `{"k"}`
    return out
        .replace(/,(\s*[\}\]\)])/g, '$1')
        .replace(/:(\s*[\}\]\)])/g, ':null$1')
        .replace(/,\s*"(?:[^"\\]|\\.)*"(\s*\})/g, '$1')
        .replace(/(\{)\s*"(?:[^"\\]|\\.)*"(\s*\})/g, '$1$2')
}

/**
 * Structurally complete a partial JSON string so `JSON.parse` succeeds.
 * Returns the completed string, or `null` if it cannot be made valid.
 */
export function repairPartialJson(input: string): string | null {
    if (input.trim() === '') return null

    const candidate = complete(input)
    try {
        JSON.parse(candidate)
        return candidate
    } catch {
        // Fall back to trimming trailing fragments (e.g. a half-written
        // number like `1.`) and re-completing each prefix.
        for (let k = input.length - 1; k > 0 && k >= input.length - 16; k--) {
            const rebuilt = complete(input.slice(0, k))
            try {
                JSON.parse(rebuilt)
                return rebuilt
            } catch {
                // keep trimming
            }
        }
        return null
    }
}
