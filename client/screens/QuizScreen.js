import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function QuizScreen({ route, navigation }) {
  const { questionType, numQuestions } = route.params;

  // Sample questions
  const questions = Array.from({ length: numQuestions }, (_, i) => ({
    id: i + 1,
    question: `This is the text for question ${i + 1}`,
    options: ["A.", "B.", "C.", "D."],
    correct: "A.",
  }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(11);
  const [showAnswer, setShowAnswer] = useState(false);

  const currentQuestion = questions[currentIndex];

  // Timer effect
  useEffect(() => {
    setTimeLeft(11);
    setSelectedOption(null);
    setShowAnswer(false);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 11;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleSubmit = () => {
    // Mark answer
    setShowAnswer(true);

    // Update score if correct
    if (questionType === "mcq" && selectedOption === currentQuestion.correct) {
      setScore((prev) => prev + 1);
    }

    // Wait a short delay before moving to next question
    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
      } else {
        navigation.navigate("ScoreScreen", {
          totalQuestions: questions.length,
          correctAnswers: score,
          questionType,
        });
      }
    }, 800);
  };

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const renderMCQOption = (opt) => {
    let bgColor = "#FFFFFF";
    let borderColor = "#E5E7EB";
    let textColor = "#1F2937";
    let icon = null;

    if (showAnswer) {
      if (opt === currentQuestion.correct) {
        bgColor = "#198678";
        borderColor = "#198678";
        textColor = "#fff";
        icon = (
          <View style={styles.iconCircle}>
            <Ionicons name="checkmark" size={20} color="#198678" />
          </View>
        );
      } else if (opt === selectedOption) {
        bgColor = "#AE2317";
        borderColor = "#AE2317";
        textColor = "#fff";
        icon = (
          <View style={styles.iconCircle}>
            <Ionicons name="close" size={20} color="#EF4444" />
          </View>
        );
      }
    } else if (selectedOption === opt) {
      bgColor = "#EDE9FE";
      borderColor = "#8B5CF6";
      textColor = "#5B21B6";
    }

    return (
      <TouchableOpacity
        key={opt}
        style={[styles.option, { backgroundColor: bgColor, borderColor: borderColor }]}
        disabled={showAnswer}
        onPress={() => setSelectedOption(opt)}
        activeOpacity={0.7}
      >
        <Text style={[styles.optionText, { color: textColor }]}>{opt}</Text>
        {icon}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar: Duration and Timer */}
        <View style={styles.topBar}>
          <Text style={styles.durationText}>Duration</Text>
          <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        </View>

        {/* Question Counter */}
        <Text style={styles.questionCounter}>
          Question {currentQuestion.id} of {questions.length}
        </Text>

        {/* Question */}
        <View style={styles.questionContainer}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </View>

        {/* MCQ Options */}
        {questionType === "mcq" ? (
          <View style={styles.optionsContainer}>
            {currentQuestion.options.map(renderMCQOption)}
          </View>
        ) : (
          // Open-ended
          <TextInput
            style={styles.input}
            placeholder="Type your answer here..."
            placeholderTextColor="#9CA3AF"
            value={selectedOption || ""}
            onChangeText={setSelectedOption}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        )}

        {/* Submit Button */}
        {!showAnswer && selectedOption && (
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#Fff",
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
    marginTop: 40,
  },
  durationText: { 
    fontSize: 24, 
    fontWeight: "600", 
    color: "#000" 
  },
  timerText: { 
    fontSize: 40, 
    fontWeight: "700", 
    color: "red" 
  },
  questionCounter: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 2,
    marginTop: 14,
  },
  questionContainer: { 
    marginBottom: 32,
    alignItems: "center",
  },
  questionText: { 
    fontSize: 24, 
    fontWeight: "bold",
    color: "#1F2937",
    textAlign: "center",
    lineHeight: 34,
  },
  optionsContainer: { 
    gap: 14,
    marginBottom: 30,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
    height: 60,
    borderRadius: 16,
    borderWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  optionText: { 
    fontSize: 18, 
    fontWeight: "600",
    flex: 1,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    fontSize: 16,
    color: "#1F2937",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    minHeight: 160,
    marginBottom: 30,
  },
  submitButton: {
    backgroundColor: "#8B5CF6",
    paddingVertical: 1,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    justifyContent: "right",
    width: "40%",
    height: 40,
    alignSelf: "flex-end",
  },
  submitButtonText: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 18,
  },
});