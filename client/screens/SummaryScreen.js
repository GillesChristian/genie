import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function SummaryScreen({ route, navigation }) {
  const { file, questionType, difficulty, numQuestions, timer } = route.params;

  const handleStartQuiz = () => {
    navigation.reset({
      index: 0,
      routes: [
        {
          name: "QuizScreen",
          params: {
            questionType,
            numQuestions,
            difficulty,
            timer,
          },
        },
      ],
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Quiz Summary</Text>

      <View style={styles.row}>
        <Text style={styles.label}>File:</Text>
        <Text style={styles.value}>{file?.name || "Uploaded File"}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Question Type:</Text>
        <Text style={styles.value}>
          {questionType === "mcq" ? "MCQuestions" : "Open-Ended"}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Difficulty:</Text>
        <Text style={styles.value}>{difficulty}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Number of Questions:</Text>
        <Text style={styles.value}>{numQuestions}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Timer:</Text>
        <Text style={styles.value}>
          {timer === "yes" ? "Enabled" : "Disabled"}
        </Text>
      </View>

      <TouchableOpacity style={styles.startButton} onPress={handleStartQuiz}>
        <Text style={styles.startButtonText}>
          {timer === "yes" ? "Start Quiz" : "Generate Questions"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  label: { fontSize: 18, fontWeight: "600", color: "#333" },
  value: { fontSize: 18, fontWeight: "400", color: "#666" },
  startButton: {
    backgroundColor: "#6B4EFF",
    padding: 16,
    borderRadius: 10,
    marginTop: 30,
  },
  startButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 18,
  },
});
