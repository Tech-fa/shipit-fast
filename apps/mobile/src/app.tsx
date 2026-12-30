import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

import { APP_TITLE } from "./title";

export function App() {
  return (
    <View style={styles.screen}>
      <Text>{APP_TITLE}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { alignItems: "center", flex: 1, justifyContent: "center" },
});
