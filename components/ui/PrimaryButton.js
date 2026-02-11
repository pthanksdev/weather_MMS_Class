import { Pressable } from "react-native";

export default function PrimaryButton({ children, onPress, style }) {
  return <Pressable onPress={onPress} style={[styles.buttoncontainer, style]}>{children}</Pressable>;
}

const styles = StyleSheet.create({
  buttoncontainer: {
    gap: 10,
    flexDirection: "row",
    alignitems: "center",
    justifyContent: "center",
    padding: 15,
    backgroundColor: "blue",
  },
}); 
   