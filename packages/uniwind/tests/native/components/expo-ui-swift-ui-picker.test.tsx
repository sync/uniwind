import { fireEvent, render } from '@testing-library/react-native'
import * as React from 'react'
import { Picker } from '../../../src/components/expo-ui/swift-ui/Picker'
import { TW_RED_500 } from '../../consts'

jest.mock('@expo/ui/swift-ui', () => {
    const React = require('react')
    const { View } = require('react-native')
    return { Picker: (props: object) => React.createElement(View, { ...props, testID: 'expo-picker' }) }
})
jest.mock('@expo/ui/swift-ui/modifiers', () => ({ tint: (color: string) => ({ $type: 'tint', color }) }))

test('Picker maps supported tint, preserves modifier precedence and generic selection events', () => {
    const onSelectionChange = jest.fn()
    const explicitTint = { $type: 'tint', color: 'blue' }
    const { getByTestId } = render(
        <Picker className="accent-red-500" selection={2} onSelectionChange={onSelectionChange} modifiers={[explicitTint]} />,
    )
    expect(getByTestId('expo-picker').props.modifiers).toEqual([{ $type: 'tint', color: TW_RED_500 }, explicitTint])
    expect(getByTestId('expo-picker').props.className).toBeUndefined()
    expect(getByTestId('expo-picker').props.selection).toBe(2)
    fireEvent(getByTestId('expo-picker'), 'selectionChange', 3)
    expect(onSelectionChange).toHaveBeenCalledWith(3)
})
