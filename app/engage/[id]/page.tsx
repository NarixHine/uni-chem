import { Suspense } from 'react'
import { headers } from 'next/headers'
import { StoredConversation } from '@/components/chat'
import { auth } from '@/lib/auth'
import { getConversationMessages } from '@/db/conversations'
import type { TutorMessage } from '@/lib/chat/message'

type Params = Promise<{ id: string }>

export default async function ConversationPage({ params }: { params: Params }) {
    const { id } = await params
    return (
        <Suspense>
            <StoredConversation key={id} id={id} messages={loadMessages(id)} />
        </Suspense>
    )
}

/** Not awaited here: a conversation this tab is already streaming skips it. */
async function loadMessages(id: string): Promise<TutorMessage[] | null> {
    const session = await auth.api.getSession({ headers: await headers() })
    return session ? getConversationMessages(session.user.id, id) : null
}
