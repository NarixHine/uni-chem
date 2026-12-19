import { test } from 'node:test'
import { deepEqual, equal } from 'node:assert/strict'
import { splitBlocks } from './blocks'
import { requestSchema } from './request'
import { draftTitle } from './message'

test('a malformed diagram leaves the surrounding explanation readable', () => {
    deepEqual(splitBlocks('第一步\n:::\n{bad}\n:::\n第二步'), [
        { kind: 'text', source: '第一步' },
        { kind: 'text', source: '第二步' },
    ])
})

test('a streaming quiz stays hidden until the closing fence', () => {
    const quiz = '||| one A\n选择正确的结构'
    deepEqual(splitBlocks(quiz), [{ kind: 'quiz', source: null }])
    deepEqual(splitBlocks(quiz + '\n|||'), [{ kind: 'quiz', source: quiz + '\n|||' }])
})

test('a display equation stays together across blank lines', () => {
    const equation = '$$A + B\n\n= C$$'
    deepEqual(splitBlocks(equation), [{ kind: 'text', source: equation }])
})

test('image-only questions work and remote files are rejected', () => {
    const file = { type: 'file', mediaType: 'image/png', url: 'data:image/png;base64,YQ==' }
    const accepts = (parts: unknown[]) => requestSchema.safeParse({
        id: 'conversation1',
        message: { id: 'question', role: 'user', parts },
    }).success
    equal(accepts([file]), true)
    equal(accepts([{ ...file, url: 'https://example.com/photo.png' }]), false)
    equal(accepts(Array(5).fill(file)), false)
    equal(accepts([{ type: 'text', text: '  ' }]), false)
})

test('draft titles fit one line even with pasted whitespace', () => {
    equal(draftTitle('  酯化反应\n   为什么？'), '酯化反应 为什么？')
    equal(draftTitle(''), '新对话')
})
