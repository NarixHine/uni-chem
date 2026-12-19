'use client'

import { useCallback, useRef, useState } from 'react'

/** Within this distance of the end, the thread counts as "at the bottom". */
const NEAR_BOTTOM = 64

function distanceToBottom() {
    return document.documentElement.scrollHeight - window.scrollY - window.innerHeight
}

function scrollToBottom() {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })
}

/**
 * Keeps the window pinned to the newest message while it grows, the way
 * Messages does, without fighting the reader: scrolling up releases the pin,
 * scrolling back to the end restores it. Opens pinned, so an existing
 * conversation starts at its latest message.
 *
 * `threadRef` goes on the element whose growth should be followed.
 */
export function useStickToBottom() {
    const pinned = useRef(true)
    const [atBottom, setAtBottom] = useState(true)

    const threadRef = useCallback((el: HTMLElement | null) => {
        if (!el) return
        let lastY = window.scrollY

        const onScroll = () => {
            const y = window.scrollY
            const near = distanceToBottom() < NEAR_BOTTOM
            // Content only ever grows below the reader, so a decreasing
            // offset means the reader scrolled up.
            if (y < lastY - 1) pinned.current = false
            else if (near) pinned.current = true
            lastY = y
            setAtBottom(near)
        }

        const observer = new ResizeObserver(() => {
            if (pinned.current) scrollToBottom()
            else setAtBottom(distanceToBottom() < NEAR_BOTTOM)
        })

        observer.observe(el)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => {
            observer.disconnect()
            window.removeEventListener('scroll', onScroll)
        }
    }, [])

    /** Jump to the newest message and follow it again. */
    const pin = useCallback(() => {
        pinned.current = true
        scrollToBottom()
    }, [])

    return { threadRef, atBottom, pin }
}
