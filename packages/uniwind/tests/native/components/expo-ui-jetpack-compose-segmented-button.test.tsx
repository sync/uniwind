import { fireEvent, render } from '@testing-library/react-native'
import * as React from 'react'
import { View } from 'react-native'
import { SegmentedButton } from '../../../src/components/expo-ui/jetpack-compose/SegmentedButton'
import { TW_BLUE_500, TW_RED_500 } from '../../consts'

jest.mock('@expo/ui/jetpack-compose', () => {
    const React = require('react')
    const { View } = require('react-native')
    const SegmentedButton = (props: object) => React.createElement(View, { ...props, testID: 'expo-segment' })
    SegmentedButton.Label = View
    return { SegmentedButton }
})

const fields = [
    'activeBorderColor',
    'activeContentColor',
    'inactiveBorderColor',
    'inactiveContentColor',
    'disabledActiveBorderColor',
    'disabledActiveContentColor',
    'disabledInactiveBorderColor',
    'disabledInactiveContentColor',
    'activeContainerColor',
    'inactiveContainerColor',
    'disabledActiveContainerColor',
    'disabledInactiveContainerColor',
] as const

describe('Expo UI Compose SegmentedButton', () => {
    test('maps every native color field and strips adapter props', () => {
        const classes = Object.fromEntries(fields.map(field => [`${field}ClassName`, 'accent-red-500']))
        const { getByTestId } = render(<SegmentedButton {...classes} selected />)
        expect(getByTestId('expo-segment').props.colors).toEqual(Object.fromEntries(fields.map(field => [field, TW_RED_500])))
        expect(getByTestId('expo-segment').props.activeBorderColorClassName).toBeUndefined()
    })

    test('resolves disabled variants and lets explicit colors win per field', () => {
        const { getByTestId } = render(
            <SegmentedButton
                enabled={false}
                activeContainerColorClassName="accent-red-500 disabled:accent-blue-500"
                activeContentColorClassName="accent-red-500"
                colors={{ activeContentColor: TW_BLUE_500 }}
            />,
        )
        expect(getByTestId('expo-segment').props.colors).toEqual({ activeContainerColor: TW_BLUE_500, activeContentColor: TW_BLUE_500 })
    })

    test('preserves events, modifiers, native defaults, and static Label', () => {
        const onClick = jest.fn()
        const modifiers = [{ $type: 'testID', testID: 'segment' }]
        const { getByTestId } = render(<SegmentedButton onClick={onClick} modifiers={modifiers} />)
        expect(getByTestId('expo-segment').props.colors).toBeUndefined()
        expect(getByTestId('expo-segment').props.modifiers).toBe(modifiers)
        fireEvent(getByTestId('expo-segment'), 'click')
        expect(onClick).toHaveBeenCalledTimes(1)
        expect(SegmentedButton.Label).toBe(View)
    })
})
