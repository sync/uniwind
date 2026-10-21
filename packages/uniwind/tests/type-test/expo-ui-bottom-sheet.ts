import '../../expo-ui'
import type { BottomSheetProps } from '@expo/ui'
import type { ModalBottomSheetProps } from '@expo/ui/jetpack-compose'
const colors = { containerColorClassName: 'accent-white', contentColorClassName: 'accent-black', scrimColorClassName: 'accent-black/50' }
const universal: BottomSheetProps = { ...colors, isPresented: true, onDismiss() {}, containerColor: 'transparent' }
const compose: ModalBottomSheetProps = { ...colors, onDismissRequest() {}, children: null }
const invalid: BottomSheetProps = {
    isPresented: true,
    onDismiss() {},
    // @ts-expect-error Color accessors accept class strings only.
    containerColorClassName: 123,
}
void [universal, compose, invalid]
