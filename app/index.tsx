import { router } from "expo-router";
import { Text, View, Button, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style= {styles.container}>
      <View style={styles.box}>
        <Text style={{ fontSize: 18, marginBottom:15, color: "#000000" }}>Welcome.</Text>
        <Button title="Start" onPress={() => router.push("/login")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  box: {
        width: 150,
        height: 155,
        borderRadius: 75,
        marginBottom: 20,
        backgroundColor: "#D2C4B4",
        borderColor: "#ccc",
        borderWidth: 1,
        justifyContent: "center",
        alignItems: "center",
    }
});
