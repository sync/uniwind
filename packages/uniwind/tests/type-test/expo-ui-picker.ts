import '../../expo-ui'
import { SegmentedButton } from '@expo/ui/jetpack-compose'
import { Picker } from '@expo/ui/swift-ui'
import type { ComponentProps } from 'react'

const numeric: Parameters<typeof Picker<number>>[0] = {
    selection: 1,
    className: 'accent-red-500',
    onSelectionChange: value => {
        value.toFixed(0)
    },
}
const textual: Parameters<typeof Picker<string>>[0] = {
    selection: 'week',
    className: 'accent-blue-500',
    onSelectionChange: value => {
        value.toUpperCase()
    },
}
const segment: ComponentProps<typeof SegmentedButton> = {
    activeContainerColorClassName: 'accent-red-500',
    disabledInactiveContentColorClassName: 'accent-blue-500',
    colors: { activeContainerColor: 'blue' },
}
void numeric
void textual
void segment
