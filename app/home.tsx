import AppBar from "@/components/AppBar";
import GoalItems from "@/components/GoalItems";
import InputGoal from "@/components/InputGoal";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { FlatList, Pressable, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const [courseGoal, setCourseGoal] = useState<any>([]);
  const [IsModalVisible, setIsModalVisible] = useState<boolean>(false);

  function addGoalHandler(enterGoalText: string) {
    if (enterGoalText === "") return;
    setCourseGoal([
      ...courseGoal,
      { text: enterGoalText, id: Math.random().toString() },
    ]);
  }
  function ModalHandler(Visiblity: boolean) {
    setIsModalVisible(Visiblity);
  }
  function DeletHanler(id: string) {
    setCourseGoal(courseGoal.filter((item: any) => item.id !== id));
  }
  return (
    <SafeAreaView style={styles.appCoantainer}>
      <StatusBar
        backgroundColor="rgba(3, 175,146, 0.73)"
        barStyle={"dark-content"}
      />

      <View style={styles.goalConater}>
        <AppBar />

        <FlatList
          data={courseGoal}
          renderItem={({ item }) => {
            return (
              <GoalItems
                GoalText={item.text}
                id={item.id}
                onDelet={DeletHanler}
              />
            );
          }}
          keyExtractor={(item) => item.id}
        />
      </View>
      <View style={styles.headerBtn}>
        <Pressable
          style={styles.addBtn}
          onPress={() => {
            setIsModalVisible(true);
          }}
        >
          <Ionicons
            name="add"
            size={40}
            color={"rgba(3, 175,146, 0.73)"}
          ></Ionicons>
        </Pressable>
        <InputGoal
          onAddGoal={addGoalHandler}
          ModalVisiblity={IsModalVisible}
          modalHandler={ModalHandler}
        />
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  appCoantainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "rgba(3, 175,146, 0.73)",
  },
  headerBtn: {
    flex: 1,
    marginTop: 10,
    borderBottomWidth: 1,
    borderColor: "#fff",
  },
  goalConater: {
    flex: 8,
  },
  addBtn: {
    height: 60,
    width: 60,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    alignSelf: "flex-end",
    elevation: 5,
  },
});
export default Home;
