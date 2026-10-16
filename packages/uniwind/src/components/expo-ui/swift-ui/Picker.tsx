import { Picker as ExpoPicker, type PickerProps } from '@expo/ui/swift-ui'
import { useStyle } from '../../native/useStyle'
import { copyComponentProperties } from '../../utils'
import { addModifiersFromStyle } from '../modifiers-utils'

// SwiftUI segmented pickers keep system-owned selected-pill and label colors.
export const Picker = copyComponentProperties(ExpoPicker, <T extends string | number | null>(props: PickerProps<T> & { className?: string }) => {
    const { className, ...pickerProps } = props
    const style = useStyle(className, props)

    return (
        <ExpoPicker
            {...pickerProps}
            modifiers={addModifiersFromStyle(style, props.modifiers)}
        />
    )
})
