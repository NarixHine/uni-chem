'use server'

import { z } from 'zod'
import { returnValidationErrors } from 'next-safe-action'
import { authActionClient } from './safe-action'
import {
    deleteConversation as dbDelete,
    renameConversation as dbRename,
} from '@/db/conversations'
import { CONVERSATION_ID } from '@/lib/chat/message'

const idSchema = z.string().regex(CONVERSATION_ID)
const titleSchema = z.string().trim().min(1).max(120)

/*
 * Conversations are created and persisted by the chat route (app/api/chat)
 * as turns stream, so the only user-initiated mutations are rename and delete.
 */

export const renameConversation = authActionClient
    .inputSchema(z.object({ id: idSchema, title: titleSchema }))
    .action(async ({ parsedInput: { id, title }, ctx }) => {
        if (!(await dbRename(ctx.auth.user.id, id, title))) notFound()
        return { id, title }
    })

export const deleteConversation = authActionClient
    .inputSchema(z.object({ id: idSchema }))
    .action(async ({ parsedInput: { id }, ctx }) => {
        if (!(await dbDelete(ctx.auth.user.id, id))) notFound()
        return { id }
    })

function notFound(): never {
    return returnValidationErrors(z.object({ id: z.string() }), {
        id: { _errors: ['Conversation not found'] },
    })
}
