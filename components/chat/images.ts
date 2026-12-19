import type { FileUIPart } from 'ai'

/** Longest edge sent to the model; plenty for a photographed problem. */
const MAX_EDGE = 2000
/** Below this size a PNG/JPEG/WebP is sent untouched (crisp screenshots). */
const PASSTHROUGH_BYTES = 1_500_000
const PASSTHROUGH_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp'])

/**
 * Turn picked, pasted or dropped files into image attachments. Non-images
 * are skipped; large or exotic images (phone photos, HEIC) are re-encoded as
 * JPEG with the longest edge capped, so a single photo never weighs megabytes.
 */
export async function imagesToParts(files: Iterable<File>): Promise<FileUIPart[]> {
    const images = Array.from(files).filter(file => file.type.startsWith('image/'))
    const results = await Promise.allSettled(images.map(toPart))
    return results.flatMap(result => result.status === 'fulfilled' ? [result.value] : [])
}

async function toPart(file: File): Promise<FileUIPart> {
    const part = (url: string, mediaType: string): FileUIPart => ({
        type: 'file',
        mediaType,
        filename: file.name,
        url,
    })

    const bitmap = await createImageBitmap(file)
    try {
        const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height))
        if (
            scale === 1 &&
            file.size <= PASSTHROUGH_BYTES &&
            PASSTHROUGH_TYPES.has(file.type)
        ) {
            return part(await readAsDataUrl(file), file.type)
        }
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(bitmap.width * scale)
        canvas.height = Math.round(bitmap.height * scale)
        const context = canvas.getContext('2d')!
        // JPEG has no alpha: flatten transparent screenshots onto white.
        context.fillStyle = '#fff'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
        return part(canvas.toDataURL('image/jpeg', 0.85), 'image/jpeg')
    } finally {
        bitmap.close()
    }
}

function readAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = () => reject(reader.error)
        reader.readAsDataURL(file)
    })
}
