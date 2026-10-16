import { SegmentedButton as ExpoSegmentedButton, type SegmentedButtonProps } from '@expo/ui/jetpack-compose'
import { useAccentColor } from '../../native/useAccentColor'
import { copyComponentProperties } from '../../utils'

export const SegmentedButton = copyComponentProperties(ExpoSegmentedButton, (props: SegmentedButtonProps) => {
    const {
        activeBorderColorClassName,
        activeContentColorClassName,
        inactiveBorderColorClassName,
        inactiveContentColorClassName,
        disabledActiveBorderColorClassName,
        disabledActiveContentColorClassName,
        disabledInactiveBorderColorClassName,
        disabledInactiveContentColorClassName,
        activeContainerColorClassName,
        inactiveContainerColorClassName,
        disabledActiveContainerColorClassName,
        disabledInactiveContainerColorClassName,
        colors: explicitColors,
        ...buttonProps
    } = props
    const state = { isDisabled: buttonProps.enabled === false }
    const activeBorderColor = useAccentColor(activeBorderColorClassName, props, state)
    const activeContentColor = useAccentColor(activeContentColorClassName, props, state)
    const inactiveBorderColor = useAccentColor(inactiveBorderColorClassName, props, state)
    const inactiveContentColor = useAccentColor(inactiveContentColorClassName, props, state)
    const disabledActiveBorderColor = useAccentColor(disabledActiveBorderColorClassName, props, state)
    const disabledActiveContentColor = useAccentColor(disabledActiveContentColorClassName, props, state)
    const disabledInactiveBorderColor = useAccentColor(disabledInactiveBorderColorClassName, props, state)
    const disabledInactiveContentColor = useAccentColor(disabledInactiveContentColorClassName, props, state)
    const activeContainerColor = useAccentColor(activeContainerColorClassName, props, state)
    const inactiveContainerColor = useAccentColor(inactiveContainerColorClassName, props, state)
    const disabledActiveContainerColor = useAccentColor(disabledActiveContainerColorClassName, props, state)
    const disabledInactiveContainerColor = useAccentColor(disabledInactiveContainerColorClassName, props, state)
    const colors = {
        ...(activeBorderColor === undefined ? {} : { activeBorderColor }),
        ...(activeContentColor === undefined ? {} : { activeContentColor }),
        ...(inactiveBorderColor === undefined ? {} : { inactiveBorderColor }),
        ...(inactiveContentColor === undefined ? {} : { inactiveContentColor }),
        ...(disabledActiveBorderColor === undefined ? {} : { disabledActiveBorderColor }),
        ...(disabledActiveContentColor === undefined ? {} : { disabledActiveContentColor }),
        ...(disabledInactiveBorderColor === undefined ? {} : { disabledInactiveBorderColor }),
        ...(disabledInactiveContentColor === undefined ? {} : { disabledInactiveContentColor }),
        ...(activeContainerColor === undefined ? {} : { activeContainerColor }),
        ...(inactiveContainerColor === undefined ? {} : { inactiveContainerColor }),
        ...(disabledActiveContainerColor === undefined ? {} : { disabledActiveContainerColor }),
        ...(disabledInactiveContainerColor === undefined ? {} : { disabledInactiveContainerColor }),
        ...explicitColors,
    }

    return <ExpoSegmentedButton {...buttonProps} colors={Object.keys(colors).length ? colors : undefined} />
})
