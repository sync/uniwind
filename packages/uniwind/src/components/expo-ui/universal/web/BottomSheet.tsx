import { BottomSheet as ExpoBottomSheet } from '@expo/ui'
import { copyComponentProperties } from '../../../utils'
import { useUniwindAccent } from '../../../web/useUniwindAccent'

export const BottomSheet = copyComponentProperties(ExpoBottomSheet, (props: React.ComponentProps<typeof ExpoBottomSheet>) => {
    const containerColor = useUniwindAccent(props.containerColorClassName)
    const contentColor = useUniwindAccent(props.contentColorClassName)
    const scrimColor = useUniwindAccent(props.scrimColorClassName)

    return (
        <ExpoBottomSheet
            {...props}
            containerColor={props.containerColor ?? containerColor}
            contentColor={props.contentColor ?? contentColor}
            scrimColor={props.scrimColor ?? scrimColor}
        />
    )
})
