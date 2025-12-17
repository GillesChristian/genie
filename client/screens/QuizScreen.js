import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function QuizScreen({ route, navigation }) {
  const { questions: receivedQuestions = [], quiz } = route.params;

  // Format questions from backend
  const questions = receivedQuestions.map((q, i) => {
    const options = typeof q.options === 'string' ? JSON.parse(q.options) : q.options;
    return {
      id: q.id || i + 1,
      question: q.question,
      options: Array.isArray(options) && options.length > 0 ? options : [],
      correct: q.answer,
      isOpenEnded: !Array.isArray(options) || options.length === 0,
    };
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showAnswer, setShowAnswer] = useState(false);

  const currentQuestion = questions[currentIndex] || {};

  // Timer effect
  useEffect(() => {
    setTimeLeft(30);
    setSelectedOption(null);
    setShowAnswer(false);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeUp();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleTimeUp = () => {
    // Time ran out - treat as no answer
    const newAnswer = { 
      question: currentQuestion.question,
      selected: null,
      correct: currentQuestion.correct,
      isCorrect: false 
    };
    
    const newAnswers = [...userAnswers, newAnswer];
    setUserAnswers(newAnswers);
    
    // Move to next question or finish
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Quiz complete
      navigation.replace("Score", {
        score,
        total: questions.length,
        answers: newAnswers,
        quiz,
      });
    }
  };

  const handleSubmit = () => {
    if (!selectedOption) {
      Alert.alert("No Answer", "Please select an answer before submitting");
      return;
    }

    // Record the answer
    const isCorrect = selectedOption === currentQuestion.correct;
    const newScore = isCorrect ? score + 1 : score;
    const newAnswer = { 
      question: currentQuestion.question,
      selected: selectedOption,
      correct: currentQuestion.correct,
      isCorrect 
    };
    
    const newAnswers = [...userAnswers, newAnswer];
    setUserAnswers(newAnswers);
    
    if (isCorrect) {
      setScore(newScore);
    }

    // Mark answer to show correct/incorrect
    setShowAnswer(true);

    // Wait a short delay before moving to next question
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        // Quiz complete - navigate to score screen
        navigation.replace("Score", {
          score: newScore,
          total: questions.length,
          answers: newAnswers,
          quiz,
        });
      }
    }, 1500);
  };

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const renderMCQOption = (opt, index) => {
    const optionLabel = String.fromCharCode(65 + index); // A, B, C, D
    let bgColor = "#FFFFFF";
    let borderColor = "#E5E7EB";
    let textColor = "#1F2937";
    let icon = null;

    if (showAnswer) {
      if (opt === currentQuestion.correct) {
        bgColor = "#10B981";
        borderColor = "#10B981";
        textColor = "#fff";
        icon = (
          <View style={styles.iconCircle}>
            <Ionicons name="checkmark" size={20} color="#fff" />
          </View>
        );
      } else if (opt === selectedOption) {
        bgColor = "#EF4444";
        borderColor = "#EF4444";
        textColor = "#fff";
        icon = (
          <View style={styles.iconCircle}>
            <Ionicons name="close" size={20} color="#fff" />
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
        key={index}
        style={[styles.option, { backgroundColor: bgColor, borderColor: borderColor }]}
        disabled={showAnswer}
        onPress={() => setSelectedOption(opt)}
        activeOpacity={0.7}
      >
        <Text style={[styles.optionText, { color: textColor }]}>
          {optionLabel}. {opt}
        </Text>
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
          <Text style={[styles.timerText, timeLeft <= 10 && { color: 'red' }]}>
            {formatTime(timeLeft)}
          </Text>
        </View>

        {/* Question Counter */}
        <Text style={styles.questionCounter}>
          Question {currentIndex + 1} of {questions.length}
        </Text>

        {/* Question */}
        <View style={styles.questionContainer}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </View>

        {/* MCQ Options or Open-ended input */}
        {currentQuestion.isOpenEnded ? (
          <TextInput
            style={styles.input}
            placeholder="Type your answer here..."
            placeholderTextColor="#9CA3AF"
            value={selectedOption || ""}
            onChangeText={setSelectedOption}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            editable={!showAnswer}
          />
        ) : (
          <View style={styles.optionsContainer}>
            {currentQuestion.options.map(renderMCQOption)}
          </View>
        )}

        {/* Submit Button */}
        {!showAnswer && (
          <TouchableOpacity 
            style={[styles.submitButton, !selectedOption && styles.submitButtonDisabled]} 
            onPress={handleSubmit}
            disabled={!selectedOption}
          >
            <Text style={styles.submitButtonText}>Submit Answer</Text>
          </TouchableOpacity>
        )}

        {showAnswer && (
          <View style={styles.feedbackContainer}>
            <Text style={[styles.feedbackText, { 
              color: selectedOption === currentQuestion.correct ? '#10B981' : '#EF4444' 
            }]}>
              {selectedOption === currentQuestion.correct ? '✓ Correct!' : '✗ Incorrect'}
            </Text>
            <Text style={styles.correctAnswerText}>
              Correct Answer: {currentQuestion.correct}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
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
    color: "#6B4EFF" 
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
    backgroundColor: "#F9FAFB",
    padding: 20,
    borderRadius: 12,
  },
  questionText: { 
    fontSize: 18, 
    fontWeight: "600", 
    color: "#111827",
    lineHeight: 26,
  },
  optionsContainer: { 
    marginBottom: 24 
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 12,
  },
  optionText: { 
    fontSize: 16, 
    fontWeight: "500",
    flex: 1,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#111827",
    minHeight: 120,
    marginBottom: 24,
  },
  submitButton: {
    backgroundColor: "#6B4EFF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  submitButtonDisabled: {
    backgroundColor: "#9CA3AF",
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  feedbackContainer: {
    backgroundColor: "#F9FAFB",
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  feedbackText: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  correctAnswerText: {
    fontSize: 16,
    color: "#6B7280",
  },
});
