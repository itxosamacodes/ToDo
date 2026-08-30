import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

function InputGoal(props: any) {
  const [enterGoalText, setEnterGoalText] = useState<string>("");

  function AddGoal() {
    props.onAddGoal(enterGoalText);
    props.modalHandler(false);
    setEnterGoalText("");
  }
  function onCancel() {
    props.modalHandler(false);
    setEnterGoalText("");
  }

  return (
    <Modal visible={props.ModalVisiblity} animationType="slide" transparent>
      <View style={styles.inputConainer}>
        <Image
          style={styles.logoImg}
          source={require("../assets/image/icon.png")}
        />
        <TextInput
          style={styles.inputBox}
          placeholder="Enter Goal"
          placeholderTextColor={"grey"}
          onChangeText={setEnterGoalText}
          value={enterGoalText}
          maxLength={20}
        />
        <View style={styles.btnContainer}>
          <Pressable
            style={[styles.btn, { backgroundColor: "red" }]}
            onPress={onCancel}
          >
            <Text style={styles.btnTitel}>Cancel</Text>
          </Pressable>
          <Pressable
            style={[styles.btn, { backgroundColor: "green" }]}
            onPress={AddGoal}
          >
            <Text style={styles.btnTitel}> Add Goal</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  inputConainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(3, 175, 146, 0.73)",
  },
  inputBox: {
    width: "75%",
    backgroundColor: "white",
    height: 55,
    borderRadius: 5,
    paddingLeft: 8,
    margin: 20,
    elevation: 5,
  },
  logoImg: {
    height: 120,
    width: 120,
  },
  btnContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    margin: 20,
  },
  btn: {
    paddingVertical: 8,
    width: "25%",
    textAlign: "center",
    alignItems: "center",
    borderRadius: 5,
  },
  btnTitel: {
    fontSize: 16,
    color: "white",
    fontWeight: "600",
  },
});
export default InputGoal;
