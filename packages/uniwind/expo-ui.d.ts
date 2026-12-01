import type { DatePickerColorClasses } from './dist/module/components/expo-ui/jetpack-compose/date-picker-colors'

declare module '@expo/ui' {
    interface BottomSheetProps {
        containerColorClassName?: string
        contentColorClassName?: string
        scrimColorClassName?: string
    }

    interface ButtonProps {
        className?: string
    }

    interface CheckboxProps {
        className?: string
    }

    interface ColumnProps {
        className?: string
    }

    interface FieldGroupProps {
        className?: string
    }

    interface FieldSectionProps {
        className?: string
    }

    interface IconProps {
        className?: string
        colorClassName?: string
    }

    interface RNHostViewProps {
        className?: string
    }

    interface RowProps {
        className?: string
    }

    interface ScrollViewProps {
        className?: string
    }

    interface SliderProps {
        className?: string
    }

    interface SpacerProps {
        className?: string
    }

    interface SwitchProps {
        className?: string
    }

    interface TextProps {
        className?: string
        textClassName?: string
    }

    interface TextInputProps {
        className?: string
        textClassName?: string
        cursorColorClassName?: string
        placeholderTextColorClassName?: string
        selectionColorClassName?: string
        selectionHandleColorClassName?: string
    }
}

declare module '@expo/ui/swift-ui' {
    function Picker<T extends string | number | null>(
        props: import('@expo/ui/swift-ui').PickerProps<T> & { className?: string },
    ): import('react').ReactElement

    interface ImageProps {
        colorClassName?: string
    }

    interface ToggleProps {
        className?: string
    }

    interface TextFieldProps {
        className?: string
    }

    interface SyncToggleProps {
        className?: string
    }

    interface StepperProps {
        className?: string
    }

    interface SliderProps {
        className?: string
    }

    interface SecureFieldProps {
        className?: string
    }

    interface ProgressViewProps {
        className?: string
    }

    interface LabelProps {
        colorClassName?: string
    }

    interface HostProps {
        className?: string
    }

    interface GaugeProps {
        className?: string
    }

    interface DatePickerProps {
        className?: string
    }

    interface ColorPickerProps {
        className?: string
    }

    interface ButtonProps {
        className?: string
    }
}

declare module '@expo/ui/jetpack-compose' {
    interface SegmentedButtonProps {
        activeBorderColorClassName?: string
        activeContentColorClassName?: string
        inactiveBorderColorClassName?: string
        inactiveContentColorClassName?: string
        disabledActiveBorderColorClassName?: string
        disabledActiveContentColorClassName?: string
        disabledInactiveBorderColorClassName?: string
        disabledInactiveContentColorClassName?: string
        activeContainerColorClassName?: string
        inactiveContainerColorClassName?: string
        disabledActiveContainerColorClassName?: string
        disabledInactiveContainerColorClassName?: string
    }

    interface BadgeProps {
        containerColorClassName?: string
        contentColorClassName?: string
    }

    interface DateTimePickerProps extends DatePickerColorClasses {
        colorClassName?: string
    }

    interface DatePickerDialogProps extends DatePickerColorClasses {
        colorClassName?: string
    }

    interface DateRangePickerProps extends DatePickerColorClasses {
        colorClassName?: string
    }

    interface DateRangePickerDialogProps extends DatePickerColorClasses {
        colorClassName?: string
    }

    interface TimePickerDialogProps {
        colorClassName?: string
    }

    interface DropdownMenuProps {
        className?: string
        colorClassName?: string
    }

    interface FloatingActionButtonProps {
        containerColorClassName?: string
    }

    interface HostProps {
        className?: string
    }

    interface IconProps {
        tintClassName?: string
    }

    interface ContainedLoadingIndicatorProps {
        colorClassName?: string
        containerColorClassName?: string
    }

    interface ModalBottomSheetProps {
        containerColorClassName?: string
        contentColorClassName?: string
        scrimColorClassName?: string
    }

    interface LinearProgressIndicatorProps {
        colorClassName?: string
        trackColorClassName?: string
    }

    interface CircularProgressIndicatorProps {
        colorClassName?: string
        trackColorClassName?: string
    }

    interface LinearWavyProgressIndicatorProps {
        colorClassName?: string
        trackColorClassName?: string
    }

    interface CircularWavyProgressIndicatorProps {
        colorClassName?: string
        trackColorClassName?: string
    }

    interface ShapeProps {
        colorClassName?: string
    }

    interface SliderProps {
        activeTickColorClassName?: string
        activeTrackColorClassName?: string
        inactiveTickColorClassName?: string
        inactiveTrackColorClassName?: string
        thumbColorClassName?: string
    }

    interface SnackbarProps {
        actionContentColorClassName?: string
        containerColorClassName?: string
        contentColorClassName?: string
        dismissActionContentColorClassName?: string
    }

    interface SurfaceProps {
        colorClassName?: string
        contentColorClassName?: string
    }

    interface SwitchProps {
        checkedTrackColorClassName?: string
        offTrackColorClassName?: string
        thumbColorClassName?: string
    }

    interface TextProps {
        colorClassName?: string
    }
}

export {}
