import type { ModalBottomSheetRef } from '@expo/ui/jetpack-compose'
import { act, render } from '@testing-library/react-native'
import * as React from 'react'
import { ModalBottomSheet } from '../../../src/components/expo-ui/jetpack-compose/ModalBottomSheet'
import { BottomSheet } from '../../../src/components/expo-ui/universal/native/BottomSheet'
import { Uniwind } from '../../../src/core'
import { TW_BLUE_500, TW_RED_500 } from '../../consts'

jest.mock('@expo/ui', () => {
    const React = require('react')
    const { View } = require('react-native')
    return { BottomSheet: Object.assign((props: object) => React.createElement(View, props), { marker: 'sheet' }) }
})
jest.mock('@expo/ui/jetpack-compose', () => {
    const React = require('react')
    const { View } = require('react-native')
    return { ModalBottomSheet: Object.assign((props: object) => React.createElement(View, props), { DragHandle: View }) }
})

describe.each([['universal', BottomSheet], ['Compose', ModalBottomSheet]] as const)('%s sheet colors', (_, Sheet) => {
    afterEach(() => act(() => Uniwind.setTheme('light')))
    test('resolves accent colors and preserves native values and props', () => {
        const onDismiss = jest.fn()
        const modifiers = [{ $type: 'test' }]
        const ref = React.createRef<ModalBottomSheetRef>()
        const props = {
            isPresented: true,
            children: null,
            onDismissRequest: onDismiss,
            onDismiss,
            modifiers,
            ref,
            testID: 'sheet',
            containerColorClassName: 'accent-red-500',
            contentColorClassName: 'accent-blue-500',
            scrimColorClassName: 'accent-red-500',
        }
        const { getByTestId, rerender } = render(<Sheet {...props} />)
        expect(getByTestId('sheet').props).toMatchObject({
            containerColor: TW_RED_500,
            contentColor: TW_BLUE_500,
            scrimColor: TW_RED_500,
            onDismiss,
            modifiers,
        })
        expect(ref.current).not.toBeNull()
        rerender(<Sheet {...props} containerColor="transparent" contentColor="#123456" scrimColor="#654321" />)
        expect(getByTestId('sheet').props).toMatchObject({ containerColor: 'transparent', contentColor: '#123456', scrimColor: '#654321' })
    })
    test('updates a mounted sheet when the theme changes', () => {
        act(() => Uniwind.setTheme('light'))
        const { getByTestId } = render(
            <Sheet
                isPresented
                children={null}
                onDismissRequest={() => {}}
                onDismiss={() => {}}
                testID="sheet"
                containerColorClassName="accent-background"
            />,
        )
        expect(getByTestId('sheet').props.containerColor).toBe('#ffffff')
        act(() => Uniwind.setTheme('dark'))
        expect(getByTestId('sheet').props.containerColor).toBe('#000000')
    })
})
test('preserves component static properties', () => {
    expect((BottomSheet as unknown as { marker: string }).marker).toBe('sheet')
    expect(ModalBottomSheet.DragHandle).toBeDefined()
})
