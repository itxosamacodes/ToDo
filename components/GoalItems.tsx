import { Pressable, StyleSheet, Text, View } from "react-native";

function GoalItems(this: any, props: any) {
  return (
    <View style={styles.goalConatainer}>
      
      <View style={styles.goalItems}>
        <Text style={styles.goalText}>{props.GoalText}</Text>
      </View>

      <Pressable
        style={styles.deletBtn}
        onPress={props.onDelet.bind(this, props.id)}
        android_ripple={{ color: "#4d1010" }}
      >
        <Text style={styles.btnTitel}>DELETE</Text>
      </Pressable>
    </View>
  );
}
export default GoalItems;
const styles = StyleSheet.create({
  goalConatainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  goalItems: {
    paddingVertical: 15,
    marginTop: 10,
    borderRadius: 5,
    backgroundColor: "rgba(3, 175, 146, 0.41)",
    width: "70%",
    paddingLeft: 5,
  },
  goalText: {
    fontSize: 16,
    color: "#fff",
  },
  deletBtn: {
    backgroundColor: "red",
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginTop: 10,
    borderRadius: 5,
  },
  btnTitel: {
    fontSize: 16,
    color: "#fff",
  },
});
