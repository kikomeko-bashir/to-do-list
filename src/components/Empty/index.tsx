import { Image, Text, View } from 'react-native'
import clipboard from '../../assets/clipboard.png'
import { styles } from './styles'

export function Empty() {
	return (
		<View style={styles.emptyContainer}>
			<Image source={clipboard} style={styles.image} />
			<Text style={styles.textBold}>
				You don’t have any tasks registered yet
			</Text>
			<Text style={[styles.textBold, styles.textRegular]}>
				Create tasks and organize your to-do items
			</Text>
		</View>
	)
}
