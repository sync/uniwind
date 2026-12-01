import type { ColorValue } from 'react-native'
import { useAccentColor } from '../../native/useAccentColor'

export interface DatePickerColorClasses {
    containerColorClassName?: string
    titleContentColorClassName?: string
    headlineContentColorClassName?: string
    weekdayContentColorClassName?: string
    subheadContentColorClassName?: string
    navigationContentColorClassName?: string
    yearContentColorClassName?: string
    disabledYearContentColorClassName?: string
    currentYearContentColorClassName?: string
    selectedYearContentColorClassName?: string
    disabledSelectedYearContentColorClassName?: string
    selectedYearContainerColorClassName?: string
    disabledSelectedYearContainerColorClassName?: string
    dayContentColorClassName?: string
    disabledDayContentColorClassName?: string
    selectedDayContentColorClassName?: string
    disabledSelectedDayContentColorClassName?: string
    selectedDayContainerColorClassName?: string
    disabledSelectedDayContainerColorClassName?: string
    todayContentColorClassName?: string
    todayDateBorderColorClassName?: string
    dayInSelectionRangeContentColorClassName?: string
    dayInSelectionRangeContainerColorClassName?: string
    dividerColorClassName?: string
}

type DatePickerColorProps = DatePickerColorClasses & {
    colorClassName?: string
    color?: ColorValue
    elementColors?: Partial<Record<DatePickerColorName, ColorValue>>
}

type DatePickerColorName =
    | 'containerColor'
    | 'titleContentColor'
    | 'headlineContentColor'
    | 'weekdayContentColor'
    | 'subheadContentColor'
    | 'navigationContentColor'
    | 'yearContentColor'
    | 'disabledYearContentColor'
    | 'currentYearContentColor'
    | 'selectedYearContentColor'
    | 'disabledSelectedYearContentColor'
    | 'selectedYearContainerColor'
    | 'disabledSelectedYearContainerColor'
    | 'dayContentColor'
    | 'disabledDayContentColor'
    | 'selectedDayContentColor'
    | 'disabledSelectedDayContentColor'
    | 'selectedDayContainerColor'
    | 'disabledSelectedDayContainerColor'
    | 'todayContentColor'
    | 'todayDateBorderColor'
    | 'dayInSelectionRangeContentColor'
    | 'dayInSelectionRangeContainerColor'
    | 'dividerColor'

export function useDatePickerColors<T extends DatePickerColorProps>(
    props: T,
): Omit<T, keyof DatePickerColorProps> & Pick<DatePickerColorProps, 'color' | 'elementColors'> {
    const {
        color: explicitColor,
        colorClassName,
        elementColors: explicitColors,
        containerColorClassName,
        titleContentColorClassName,
        headlineContentColorClassName,
        weekdayContentColorClassName,
        subheadContentColorClassName,
        navigationContentColorClassName,
        yearContentColorClassName,
        disabledYearContentColorClassName,
        currentYearContentColorClassName,
        selectedYearContentColorClassName,
        disabledSelectedYearContentColorClassName,
        selectedYearContainerColorClassName,
        disabledSelectedYearContainerColorClassName,
        dayContentColorClassName,
        disabledDayContentColorClassName,
        selectedDayContentColorClassName,
        disabledSelectedDayContentColorClassName,
        selectedDayContainerColorClassName,
        disabledSelectedDayContainerColorClassName,
        todayContentColorClassName,
        todayDateBorderColorClassName,
        dayInSelectionRangeContentColorClassName,
        dayInSelectionRangeContainerColorClassName,
        dividerColorClassName,
        ...nativeProps
    } = props
    const color = useAccentColor(colorClassName, props)
    const containerColor = useAccentColor(containerColorClassName, props)
    const titleContentColor = useAccentColor(titleContentColorClassName, props)
    const headlineContentColor = useAccentColor(headlineContentColorClassName, props)
    const weekdayContentColor = useAccentColor(weekdayContentColorClassName, props)
    const subheadContentColor = useAccentColor(subheadContentColorClassName, props)
    const navigationContentColor = useAccentColor(navigationContentColorClassName, props)
    const yearContentColor = useAccentColor(yearContentColorClassName, props)
    const disabledYearContentColor = useAccentColor(disabledYearContentColorClassName, props)
    const currentYearContentColor = useAccentColor(currentYearContentColorClassName, props)
    const selectedYearContentColor = useAccentColor(selectedYearContentColorClassName, props)
    const disabledSelectedYearContentColor = useAccentColor(disabledSelectedYearContentColorClassName, props)
    const selectedYearContainerColor = useAccentColor(selectedYearContainerColorClassName, props)
    const disabledSelectedYearContainerColor = useAccentColor(disabledSelectedYearContainerColorClassName, props)
    const dayContentColor = useAccentColor(dayContentColorClassName, props)
    const disabledDayContentColor = useAccentColor(disabledDayContentColorClassName, props)
    const selectedDayContentColor = useAccentColor(selectedDayContentColorClassName, props)
    const disabledSelectedDayContentColor = useAccentColor(disabledSelectedDayContentColorClassName, props)
    const selectedDayContainerColor = useAccentColor(selectedDayContainerColorClassName, props)
    const disabledSelectedDayContainerColor = useAccentColor(disabledSelectedDayContainerColorClassName, props)
    const todayContentColor = useAccentColor(todayContentColorClassName, props)
    const todayDateBorderColor = useAccentColor(todayDateBorderColorClassName, props)
    const dayInSelectionRangeContentColor = useAccentColor(dayInSelectionRangeContentColorClassName, props)
    const dayInSelectionRangeContainerColor = useAccentColor(dayInSelectionRangeContainerColorClassName, props)
    const dividerColor = useAccentColor(dividerColorClassName, props)
    const resolvedColors = {
        ...(containerColor === undefined ? {} : { containerColor }),
        ...(titleContentColor === undefined ? {} : { titleContentColor }),
        ...(headlineContentColor === undefined ? {} : { headlineContentColor }),
        ...(weekdayContentColor === undefined ? {} : { weekdayContentColor }),
        ...(subheadContentColor === undefined ? {} : { subheadContentColor }),
        ...(navigationContentColor === undefined ? {} : { navigationContentColor }),
        ...(yearContentColor === undefined ? {} : { yearContentColor }),
        ...(disabledYearContentColor === undefined ? {} : { disabledYearContentColor }),
        ...(currentYearContentColor === undefined ? {} : { currentYearContentColor }),
        ...(selectedYearContentColor === undefined ? {} : { selectedYearContentColor }),
        ...(disabledSelectedYearContentColor === undefined ? {} : { disabledSelectedYearContentColor }),
        ...(selectedYearContainerColor === undefined ? {} : { selectedYearContainerColor }),
        ...(disabledSelectedYearContainerColor === undefined ? {} : { disabledSelectedYearContainerColor }),
        ...(dayContentColor === undefined ? {} : { dayContentColor }),
        ...(disabledDayContentColor === undefined ? {} : { disabledDayContentColor }),
        ...(selectedDayContentColor === undefined ? {} : { selectedDayContentColor }),
        ...(disabledSelectedDayContentColor === undefined ? {} : { disabledSelectedDayContentColor }),
        ...(selectedDayContainerColor === undefined ? {} : { selectedDayContainerColor }),
        ...(disabledSelectedDayContainerColor === undefined ? {} : { disabledSelectedDayContainerColor }),
        ...(todayContentColor === undefined ? {} : { todayContentColor }),
        ...(todayDateBorderColor === undefined ? {} : { todayDateBorderColor }),
        ...(dayInSelectionRangeContentColor === undefined ? {} : { dayInSelectionRangeContentColor }),
        ...(dayInSelectionRangeContainerColor === undefined ? {} : { dayInSelectionRangeContainerColor }),
        ...(dividerColor === undefined ? {} : { dividerColor }),
        ...explicitColors,
    }
    return {
        ...nativeProps,
        color: explicitColor ?? color,
        elementColors: Object.keys(resolvedColors).length ? resolvedColors : undefined,
    }
}
