import Main from '@/components/main'
import { Markdown } from '@/components/markdown'
import { NextArticleButton } from '@/components/next-article-button'
import { PostAvatar } from '@/components/post-avatar'
import { posts } from '@/lib/posts'
import { notFound } from 'next/navigation'
import { ComponentProps, Suspense } from 'react'
import { EditPostButton } from '@/components/post-editor/edit-post-button'
import { auth } from '@/lib/auth'
import { verifyAdmin } from '@/lib/utils'
import { headers } from 'next/headers'

type LearnPageParams = Promise<{ slug: string }>

export async function generateMetadata({ params }: { params: LearnPageParams }) {
    const { slug } = await params
    const post = posts.find(p => p.slug === slug)
    if (post) return { title: `${post.title} · 亲民反应`, description: post.excerpt }
}

export default function Page({ params }: { params: LearnPageParams }) {
    return (
        <Main className='w-full pb-32'>
            <Suspense>
                <ArticleSection params={params} />
            </Suspense>
        </Main>
    )
}

async function ArticleSection({ params }: { params: LearnPageParams }) {
    const { slug } = await params
    const post = posts.find(post => post.slug === slug)
    if (!post) {
        notFound()
    }
    const { text, title } = post
    const index = posts.indexOf(post)
    const next = posts[index + 1]
    return (
        <article>
            <div className='prose dark:prose-invert pb-3'>
                <div className='flex gap-3 items-start'>
                    <PostAvatar
                        seed={post.slug}
                        className='h-[2.15625rem] w-[2.15625rem]'
                    />
                    <h1 className='font-serif -mb-4 font-medium text-balance [overflow-wrap:anywhere]'>{title}</h1>
                </div>
            </div>
            <Suspense>
                <EditPostServer slug={post.slug} />
            </Suspense>
            <Markdown>{text}</Markdown>
            <NextArticleButton
                href={next ? `/learn/${next.slug}` : '/'}
                title={next?.title ?? '课程目录'}
            />
        </article>
    )
}

async function EditPostServer(props: ComponentProps<typeof EditPostButton>) {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    const isAdmin = verifyAdmin(session)
    if (isAdmin) return <EditPostButton {...props} />
    else return null
}
