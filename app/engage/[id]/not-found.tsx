'use client'

import Link from 'next/link'
import { Button } from '@heroui/react'

export default function ConversationNotFound() {
    return (
        <div className='flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center'>
            <h1 className='font-serif text-4xl tracking-tight'>找不到这个对话</h1>
            <p className='mt-3 text-muted'>它可能已被删除。</p>
            <Button
                render={props => <Link href='/engage' {...(props as object)} />}
                className='mt-8 rounded-full'
            >
                新对话
            </Button>
        </div>
    )
}
