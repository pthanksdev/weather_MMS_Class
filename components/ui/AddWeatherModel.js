import { Modal } from 'react-native'
export default function AddWeatherModel(open) {
  return (
    <Modal visible={open} animationType="slide" transparent={true}  >
        <Text>Model</Text>

    </Modal>
  )
}
