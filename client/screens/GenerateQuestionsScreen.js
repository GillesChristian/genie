import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";

export default function GenerateQuestionsScreen({ route, navigation }) {
  const { file, quiz } = route.params || {};
  const [questionType, setQuestionType] = useState(null);
  const [difficulty, setDifficulty] = useState(null);
  const [numQuestions, setNumQuestions] = useState(5);
  const [timer, setTimer] = useState(null);
  const [showCancel, setShowCancel] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  console.log("File received:", file);
  console.log("Quiz received:", quiz);

  const handleReset = () => {
    setQuestionType(null);
    setDifficulty(null);
    setNumQuestions(5);
    setTimer(null);
    setShowCancel(false);
  };

  const getButtonText = () =>
    timer === "yes" ? "Take Quiz" : "Generate Questions";

  const handleGenerate = async () => {
    if (!quiz || !quiz.id) {
      Alert.alert("Error", "Quiz data is missing. Please upload a file first.");
      return;
    }

    try {
      setIsGenerating(true);

      const response = await fetch(
        "http://192.168.100.151:5000/api/quiz/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            quizId: quiz.id,
            questionType,
            difficulty,
            numQuestions,
          }),
        }
      );

      const data = await response.json();
      console.log("Generated questions data:", data);

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate questions");
      }

      navigation.navigate(timer === "yes" ? "Quiz" : "Questions", {
        questions: data.questions,
        quiz: quiz,
        mode: timer === "yes" ? "quiz" : "questions",
        questionType,
      });
    } catch (error) {
      console.error("Error generating questions:", error);
      Alert.alert(
        "Error",
        error.message || "Failed to generate questions. Please try again."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => {
            handleGenerate();
            navigation.goBack();
          }}
        >
          <Ionicons name="arrow-back" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Generate Questions</Text>
      </View>
      <View style={styles.line} />

      {/* File Info */}
      <View style={styles.fileBox}>
        <Image
          source={
            file?.name?.endsWith(".pdf")
              ? require("../assets/pdf.png")
              : require("../assets/pdf.png")
          }
          style={styles.fileIcon}
        />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.fileName}>{file?.name || "Uploaded File"}</Text>
          <Text style={styles.fileSize}>
            {file?.size
              ? `${(file.size / 1024).toFixed(2)} KB`
              : "Unknown Size"}
          </Text>
        </View>
        <View style={styles.completeRow}>
          <Ionicons name="checkmark-circle" size={24} color="#6B4EFF" />
          <Text style={{ marginLeft: 6 }}>Complete</Text>
        </View>
      </View>

      {/* Question Type */}
      <Text style={styles.sectionTitle}>Select Question Type</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            questionType === "mcq" && styles.typeButtonActive,
          ]}
          onPress={() => setQuestionType("mcq")}
        >
          <Text
            style={[
              styles.typeButtonText,
              questionType === "mcq" && styles.typeButtonTextActive,
            ]}
          >
            MCQuestions
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            questionType === "open" && styles.typeButtonActive,
          ]}
          onPress={() => setQuestionType("open")}
        >
          <Text
            style={[
              styles.typeButtonText,
              questionType === "open" && styles.typeButtonTextActive,
            ]}
          >
            Open-Ended Questions
          </Text>
        </TouchableOpacity>
      </View>

      {/* Difficulty Level */}
      {questionType && (
        <>
          <Text style={styles.sectionTitle}>Difficulty Level</Text>
          <View style={styles.row}>
            {["easy", "intermediate", "difficult"].map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.difficultyButton,
                  difficulty === level && styles.difficultyButtonActive,
                ]}
                onPress={() => setDifficulty(level)}
              >
                <Text
                  style={[
                    styles.difficultyText,
                    difficulty === level && styles.difficultyTextActive,
                  ]}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      {/* Number of Questions & Timer */}
      {difficulty && (
        <>
          <Text style={styles.sectionTitle}>Number of Questions</Text>
          <View style={{ alignItems: "center", marginVertical: 10 }}>
            <Slider
              style={{ width: "90%", height: 40 }}
              minimumValue={1}
              maximumValue={20}
              step={1}
              value={numQuestions}
              onValueChange={setNumQuestions}
              minimumTrackTintColor="#6B4EFF"
              maximumTrackTintColor="#ddd"
              thumbTintColor="#6B4EFF"
            />
            <Text>{numQuestions}</Text>
          </View>

          <Text style={styles.sectionTitle}>Timer</Text>
          <View style={styles.row}>
            {["yes", "no"].map((t) => (
              <TouchableOpacity
                key={t}
                style={[
                  styles.timerButton,
                  timer === t && styles.timerButtonActive,
                ]}
                onPress={() => {
                  setTimer(t);
                  setShowCancel(t === "yes");
                }}
              >
                <Text
                  style={[
                    styles.timerText,
                    timer === t && styles.timerTextActive,
                  ]}
                >
                  {t.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      {/* Cancel Button */}
      {showCancel && (
        <TouchableOpacity style={styles.cancel} onPress={handleReset}>
          <Ionicons name="close-circle" size={28} color="#6B4EFF" />
        </TouchableOpacity>
      )}

      {/* Generate / Take Quiz Button */}
      {difficulty && (
        <TouchableOpacity
          style={[
            styles.generateButton,
            isGenerating && styles.generateButtonDisabled,
          ]}
          onPress={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.generateButtonText}>{getButtonText()}</Text>
          )}
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
    marginTop: 50,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 12,
    color: "#333",
  },
  line: { height: 1, backgroundColor: "#ddd", marginVertical: 10 },
  fileBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAECF0",
    borderRadius: 12,
    padding: 12,
    height: 100,
    marginVertical: 15,
    backgroundColor: "#fff",
  },
  fileIcon: { width: 34, height: 42 },
  fileName: { fontWeight: "bold", fontSize: 16 },
  fileSize: { color: "#666", fontSize: 12 },
  completeRow: { flexDirection: "row", alignItems: "center" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "500",
    marginVertical: 8,
    color: "#101828",
  },
  row: { flexDirection: "row", gap: 12, marginBottom: 22 },
  typeButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: "#6B4EFF",
    borderRadius: 8,
    alignItems: "center",
  },
  typeButtonActive: { backgroundColor: "#6B4EFF" },
  typeButtonText: { color: "#6B4EFF", fontWeight: "bold" },
  typeButtonTextActive: { color: "#fff" },
  difficultyButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: "#6B4EFF",
    borderRadius: 8,
    alignItems: "center",
  },
  difficultyButtonActive: { backgroundColor: "#6B4EFF" },
  difficultyText: { color: "#6B4EFF", fontWeight: "bold" },
  difficultyTextActive: { color: "#fff" },
  timerButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: "#6B4EFF",
    borderRadius: 8,
    alignItems: "center",
  },
  timerButtonActive: { backgroundColor: "#6B4EFF" },
  timerText: { color: "#6B4EFF", fontWeight: "bold" },
  timerTextActive: { color: "#fff" },
  cancel: { position: "absolute", top: 18, right: 20 },
  generateButton: {
    backgroundColor: "#6B4EFF",
    padding: 16,
    borderRadius: 10,
    marginTop: 20,
  },
  generateButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
  generateButtonDisabled: {
    opacity: 0.6,
  },
});
