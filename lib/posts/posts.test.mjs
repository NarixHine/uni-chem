import { expect, test } from 'bun:test'
import katex from 'katex'
import { preprocessGlossary } from '../glossary'
import { parseQuizBody } from '../quiz'
import { posts } from './index'

const slugs = new Set(posts.map(post => post.slug))

test('lesson slugs are unique', () => {
    expect(slugs.size).toBe(posts.length)
})

test('glossary definitions only open on the first prose occurrence', () => {
    const markup = [
        '<h3 id="allyl">极限结构</h3>',
        '[极限结构](/learn/resonance)',
        '$\\text{极限结构}$',
        '||| one A\nQ\n极限结构\nA\n甲\nB\n乙\n|||',
    ].join('\n\n')
    const result = preprocessGlossary(markup + '\n\n共振式又称极限结构。')
    expect(result).toStartWith(markup)
    expect(result.slice(markup.length)).toMatch(/^\s*<glance data="[^"]+" \/>又称极限结构。$/)
})

for (const { slug, text } of posts) {
    test(slug, () => {
        expect(text.trim().length).toBeGreaterThan(0)
        expect(text).not.toMatch(/[\x08\x0c\r\t]/)
        for (const [, target, anchor] of text.matchAll(/\]\(\/learn\/([\w-]+)(?:#([\w-]+))?\)/g)) {
            expect(slugs.has(target)).toBe(true)
            if (anchor) {
                const lesson = posts.find(post => post.slug === target)
                expect(lesson.text.split('id="' + anchor + '"')).toHaveLength(2)
            }
        }

        const math = /([$]{1,2})(.+?)\1/gs
        for (const [, delimiter, expr] of text.matchAll(math)) {
            katex.renderToString(expr, { displayMode: delimiter === '$$', strict: 'ignore' })
        }
        expect(text.replace(math, '')).not.toContain('$')

        const diagrams = /:::\s*\n(.*?):::/gs
        for (const [, source] of text.matchAll(diagrams)) {
            const diagram = JSON.parse(source)
            expect(diagram.m.length).toBeGreaterThan(0)
            const ids = new Set()
            for (const { a, b = [] } of diagram.m) {
                for (const part of [...a, ...b]) if (part.i) ids.add(part.i)
                for (const { b: start, e: end } of b) {
                    for (const ref of [start, end]) {
                        expect(typeof ref === 'number' ? a[ref] : a.find(atom => atom.i === ref)).toBeDefined()
                    }
                }
            }
            for (const shape of diagram.s ?? []) {
                if (shape.t !== 'Pusher') continue
                expect(ids.has(shape.o1)).toBe(true)
                expect(ids.has(shape.o2)).toBe(true)
            }
        }
        expect(text.replace(diagrams, '')).not.toContain(':::')

        const quizzes = /\|\|\|\s*(one|some)\s+([A-E]+)\s*\n(.*?)\|\|\|/gs
        const exercises = [...text.matchAll(quizzes)]
        expect(exercises.length).toBeGreaterThanOrEqual(3)
        for (const [, mode, answer, body] of exercises) {
            const { question, explanation, options } = parseQuizBody(body)
            expect(question).toBeTruthy()
            if (explanation !== undefined) expect(explanation.trim()).toBeTruthy()
            expect(options.length).toBeGreaterThanOrEqual(2)
            expect(options.every(option => option.content)).toBe(true)
            if (mode === 'one') expect(answer).toHaveLength(1)
            for (const letter of answer) {
                expect(options.some(option => option.letter === letter)).toBe(true)
            }
        }
        expect(text.replace(quizzes, '')).not.toContain('|||')
    })
}
