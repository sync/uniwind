import * as ExpoUI from '@expo/ui/jetpack-compose'
import type {
    DatePickerDialogProps,
    DateRangePickerDialogProps,
    DateRangePickerProps,
    DateTimePickerProps,
    TimePickerDialogProps,
} from '@expo/ui/jetpack-compose'
import type { ComponentType } from 'react'
import { useAccentColor } from '../../native/useAccentColor'
import { copyComponentProperties } from '../../utils'
import { useDatePickerColors } from './date-picker-colors'

export const DateTimePicker = copyComponentProperties(ExpoUI.DateTimePicker, (props: DateTimePickerProps) => {
    const nativeProps = useDatePickerColors(props)
    return <ExpoUI.DateTimePicker {...nativeProps} />
})

export const DatePickerDialog = copyComponentProperties(ExpoUI.DatePickerDialog, (props: DatePickerDialogProps) => {
    const nativeProps = useDatePickerColors(props)
    return <ExpoUI.DatePickerDialog {...nativeProps} />
})

// Older Expo UI versions have no range controls. Do not access their properties at module startup.
function rangeAdapter<P extends DateRangePickerProps>(Component: ComponentType<P> | undefined, name: string) {
    const Adapter = (props: P) => {
        const nativeProps = useDatePickerColors(props)
        if (!Component) {
            throw new Error(`${name} requires an Expo UI version that exports native date range controls.`)
        }
        return <Component {...nativeProps as P} />
    }
    const StyledComponent = Component ? copyComponentProperties(Component, Adapter) : Adapter
    return Object.assign(StyledComponent, { isAvailable: Boolean(Component) })
}

export const DateRangePicker = rangeAdapter<DateRangePickerProps>(ExpoUI.DateRangePicker, 'DateRangePicker')
export const DateRangePickerDialog = rangeAdapter<DateRangePickerDialogProps>(ExpoUI.DateRangePickerDialog, 'DateRangePickerDialog')

export const TimePickerDialog = copyComponentProperties(ExpoUI.TimePickerDialog, (props: TimePickerDialogProps) => {
    const { colorClassName, ...nativeProps } = props
    const color = useAccentColor(colorClassName, props)
    return <ExpoUI.TimePickerDialog {...nativeProps} color={props.color ?? color} />
})
