import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { verifyAdmin } from '@/lib/utils'
import { listConversations } from '@/db/conversations'
import { EngageShell } from '@/components/engage/shell'

export const metadata: Metadata = { title: 'AI 助教' }

export default async function EngageLayout({ children }: { children: React.ReactNode }) {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session) redirect('/sign-in')

    const conversations = await listConversations(session.user.id)

    return (
        <EngageShell initial={conversations} isAdmin={verifyAdmin(session)}>
            {children}
        </EngageShell>
    )
}
