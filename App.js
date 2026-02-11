import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {Ionicons, FontAwesome} from "@expo/vector-icons";
import PrimaryButton from "./components/ui/PrimaryButton";
import AddWeatherModel from "./components/ui/AddWeatherModel";

export default function App() {

  const [isModelOpen, setIsModelOpen] = useState(false);

  function handleAddWeather() {
    setIsModelOpen(true); 
  }

  return (
    <LinearGradient style={styles.rootcontainer} colors={["skyblue", "blue"]}>
      <SafeAreaView>
        <View>
          <PrimaryButton style={styles.buttoncontainer}>
            <Ionicons name="add" size={24} color="white" />
            <Text style={{color:"white", fontSize: 26}}>Add Weather</Text>
          </PrimaryButton>
        </View>
        {isModel && (
          <View>
          <AddWeatherModel open={isModelOpen} />
        </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  rootcontainer: {
    flex: 1,
  },

  buttoncontainer: {
    marginVertical: 20,
    marginHorizontal: 20,
  },
});
