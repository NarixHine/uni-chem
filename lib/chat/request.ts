import { z } from 'zod'
import { CONVERSATION_ID, MAX_IMAGE_BYTES } from './message'

const image = z.object({
    type: z.literal('file'),
    filename: z.string().optional(),
    mediaType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
    url: z.string().max(MAX_IMAGE_BYTES),
}).refine(file => file.url.startsWith(`data:${file.mediaType};base64,`) &&
    /^[A-Za-z0-9+/]+={0,2}$/.test(file.url.slice(file.url.indexOf(',') + 1)))

const text = z.object({ type: z.literal('text'), text: z.string().trim().min(1) })

export const requestSchema = z.object({
    id: z.string().regex(CONVERSATION_ID),
    message: z.object({
        id: z.string().min(1).max(128),
        role: z.literal('user'),
        parts: z.array(z.union([text, image])).min(1).max(5).refine(parts => {
            const images = parts.filter(part => part.type === 'file')
            return images.length <= 4 && parts.length - images.length <= 1 &&
                images.reduce((total, file) => total + file.url.length, 0) <= MAX_IMAGE_BYTES
        }),
    }),
})
