import { BottomSheet as ExpoBottomSheet } from '@expo/ui'
import { useAccentColor } from '../../../native/useAccentColor'
import { copyComponentProperties } from '../../../utils'

export const BottomSheet = copyComponentProperties(ExpoBottomSheet, (props: React.ComponentProps<typeof ExpoBottomSheet>) => {
    const containerColor = useAccentColor(props.containerColorClassName, props)
    const contentColor = useAccentColor(props.contentColorClassName, props)
    const scrimColor = useAccentColor(props.scrimColorClassName, props)

    return (
        <ExpoBottomSheet
            {...props}
            containerColor={props.containerColor ?? containerColor}
            contentColor={props.contentColor ?? contentColor}
            scrimColor={props.scrimColor ?? scrimColor}
        />
    )
})
