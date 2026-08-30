import { router } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";

function Index() {
  useEffect(() => {
    setTimeout(() => {
      router.replace("/home");
    }, 1500);
  }, []);
  return (
    <View style={styles.App}>
      <Image
        style={styles.logo}
        source={require("..//assets/image/icon.png")}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  App: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(3, 175,146, 0.73)",
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
  },
});
export default Index;
