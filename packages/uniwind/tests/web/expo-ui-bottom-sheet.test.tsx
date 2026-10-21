import { act, render } from '@testing-library/react'
import * as React from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { BottomSheet } from '../../src/components/expo-ui/universal/web/BottomSheet'
import { Uniwind } from '../../src/core'
const state = vi.hoisted(() => ({ color: '#ffffff', props: {} as Record<string, unknown> }))
vi.mock(
    '../../src/core/web',
    async importOriginal => ({ ...await importOriginal(), getWebStyles: (className: string) => className ? { accentColor: state.color } : {} }),
)
vi.mock('@expo/ui', () => ({
    BottomSheet: Object.assign((props: Record<string, unknown>) => {
        state.props = props
        return null
    }, { marker: 'sheet' }),
}))
afterEach(() => {
    state.color = '#ffffff'
    act(() => Uniwind.setTheme('light'))
})
test('resolves accent utilities reactively, preserves props and gives explicit colors precedence', () => {
    const onDismiss = vi.fn()
    const modifiers = [{ $type: 'test' }]
    const ref = React.createRef<unknown>()
    const props = {
        isPresented: true,
        onDismiss,
        modifiers,
        ref,
        containerColorClassName: 'accent-background',
        contentColorClassName: 'accent-background',
        scrimColorClassName: 'accent-background',
    }
    const { rerender } = render(<BottomSheet {...props} />)
    expect(state.props).toMatchObject({ containerColor: '#ffffff', contentColor: '#ffffff', scrimColor: '#ffffff', ref, onDismiss, modifiers })
    act(() => {
        state.color = '#000000'
        Uniwind.setTheme('dark')
    })
    expect(state.props.containerColor).toBe('#000000')
    rerender(<BottomSheet {...props} containerColor="transparent" contentColor="#123456" scrimColor="#654321" />)
    expect(state.props).toMatchObject({ containerColor: 'transparent', contentColor: '#123456', scrimColor: '#654321' })
    expect((BottomSheet as unknown as { marker: string }).marker).toBe('sheet')
})
