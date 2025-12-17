import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function QuizHistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const savedHistory = await AsyncStorage.getItem("quizHistory");
        if (savedHistory) setHistory(JSON.parse(savedHistory));
      } catch (err) {
        console.error("Error loading quiz history:", err);
      }
    };
    fetchHistory();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <Text style={styles.quizTitle}>{item.quizType.toUpperCase()}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>

      <Text style={styles.detail}>Questions: {item.totalQuestions}</Text>
      <Text style={styles.detail}>
        Score: {item.correctAnswers}/{item.totalQuestions} (
        {Math.round((item.correctAnswers / item.totalQuestions) * 100)}%)
      </Text>
      <Text style={styles.detail}>Duration: {item.duration}s</Text>

      <TouchableOpacity
        style={styles.viewBtn}
        onPress={() =>
          navigation.navigate("QuizResultDetail", { quizData: item })
        }
      >
        <Text style={styles.viewBtnText}>View Details</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Quiz History</Text>

      {history.length === 0 ? (
        <Text style={styles.noHistory}>No quiz attempts yet.</Text>
      ) : (
        <FlatList
          data={history.reverse()}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB", padding: 20 },
  header: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#6B4EFF",
    marginBottom: 20,
    textAlign: "left",
    marginTop: 70,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quizTitle: { fontSize: 18, fontWeight: "bold", color: "#111827" },
  date: { fontSize: 14, color: "#6B7280" },
  detail: { fontSize: 15, color: "#374151", marginTop: 6 },
  viewBtn: {
    backgroundColor: "#6B4EFF",
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  viewBtnText: { color: "#fff", fontWeight: "bold" },
  noHistory: {
    textAlign: "left",
    fontSize: 16,
    color: "#6B7280",
    marginTop: 0,
  },
});
