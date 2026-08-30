import { StyleSheet, Text, View } from "react-native";

function AppBar() {
  return (
    <View style={styles.appBar}>
      <Text style={styles.titel}>ToDos</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  appBar: {
    paddingVertical: 10,
    backgroundColor: "#ffffffd2",
    borderRadius: 5,
  },
  titel: {
    fontSize: 18,
    fontWeight: "500",
    color: "rgba(3, 175,146, 0.73)",
    textAlign: "center",
  },
});
export default AppBar;
