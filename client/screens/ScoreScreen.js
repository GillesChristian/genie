import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { format } from "date-fns";

const { width } = Dimensions.get("window");

export default function ScoreScreen({ route, navigation }) {
  const { total = 0, score = 0, answers = [], quiz } = route.params;
  const totalQuestions = total;
  const correctAnswers = score;

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  // Determine performance level
  const getPerformance = () => {
    if (percentage >= 90)
      return {
        emoji: "🎉",
        text: "Outstanding!",
        color: "#10B981",
        message: "You're a quiz master!",
      };
    if (percentage >= 75)
      return {
        emoji: "🌟",
        text: "Great Job!",
        color: "#6B4EFF",
        message: "Keep up the excellent work!",
      };
    if (percentage >= 60)
      return {
        emoji: "👍",
        text: "Good Work!",
        color: "#F59E0B",
        message: "You're making progress!",
      };
    if (percentage >= 40)
      return {
        emoji: "💪",
        text: "Keep Trying!",
        color: "#F97316",
        message: "Practice makes perfect!",
      };
    return {
      emoji: "📚",
      text: "Need More Practice",
      color: "#EF4444",
      message: "Don't give up, keep learning!",
    };
  };

  const performance = getPerformance();

  // Save quiz result to AsyncStorage
  useEffect(() => {
    const saveHistory = async () => {
      try {
        const newRecord = {
          date: format(new Date(), "PPP p"),
          score: `${correctAnswers}/${totalQuestions}`,
          correctAnswers,
          totalQuestions,
          percentage,
        };

        const existingHistory = await AsyncStorage.getItem("quizHistory");
        const parsedHistory = existingHistory
          ? JSON.parse(existingHistory)
          : [];
        parsedHistory.push(newRecord);
        await AsyncStorage.setItem(
          "quizHistory",
          JSON.stringify(parsedHistory)
        );
      } catch (error) {
        console.error("Error saving quiz history:", error);
      }
    };

    saveHistory();

    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Animate progress ring
    Animated.timing(progressAnim, {
      toValue: percentage,
      duration: 1500,
      useNativeDriver: false,
    }).start();
  }, []);

  // ✅ Correct navigation to GenerateQuestionsScreen
  const handleTryAgain = () => {
    navigation.replace("GenerateQuestions");
  };

  return (
    <View style={styles.container}>
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Animated.View
          style={[styles.iconContainer, { transform: [{ scale: scaleAnim }] }]}
        >
          <View style={[styles.iconCircle, { borderColor: performance.color }]}>
            <Text style={styles.iconEmoji}>{performance.emoji}</Text>
          </View>
        </Animated.View>

        <Text style={[styles.performanceTitle, { color: performance.color }]}>
          {performance.text}
        </Text>
        <Text style={styles.performanceMessage}>{performance.message}</Text>

        <View style={styles.scoreCircleContainer}>
          <View
            style={[styles.scoreCircle, { borderColor: performance.color }]}
          >
            <Text style={styles.percentageText}>{percentage}%</Text>
            <Text style={styles.scoreLabel}>Score</Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { borderLeftColor: "#198678" }]}>
            <Text style={styles.statIcon}>✓</Text>
            <View style={styles.statInfo}>
              <Text style={styles.statValue}>{correctAnswers}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
          </View>

          <View style={[styles.statCard, { borderLeftColor: "#AE2317" }]}>
            <Text style={styles.statIcon}>✕</Text>
            <View style={styles.statInfo}>
              <Text style={styles.statValue}>
                {totalQuestions - correctAnswers}
              </Text>
              <Text style={styles.statLabel}>Incorrect</Text>
            </View>
          </View>

          <View style={[styles.statCard, { borderLeftColor: "#6B4EFF" }]}>
            <Text style={styles.statIcon}>📊</Text>
            <View style={styles.statInfo}>
              <Text style={styles.statValue}>{totalQuestions}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
          </View>
        </View>

        {/* ✅ Try Again Button now works */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.primaryButton,
              { backgroundColor: performance.color },
            ]}
            onPress={handleTryAgain}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quoteContainer}>
          <Text style={styles.quoteIcon}>💡</Text>
          <Text style={styles.quoteText}>
            {percentage >= 75
              ? "Success is the sum of small efforts repeated day in and day out."
              : "Every expert was once a beginner. Keep learning!"}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

// Your existing styles remain unchanged
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF", position: "relative" },
  bgCircle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "#6c4effa2",
    top: -100,
    right: -100,
  },
  bgCircle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#6c4effa2",
    bottom: -50,
    left: -50,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    paddingTop: 80,
  },
  iconContainer: { marginBottom: 14 },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  iconEmoji: { fontSize: 70 },
  performanceTitle: {
    fontSize: 49,
    fontWeight: "bold",
    marginBottom: 2,
    textAlign: "center",
  },
  performanceMessage: {
    fontSize: 20,
    color: "#000",
    marginBottom: 32,
    textAlign: "center",
  },
  scoreCircleContainer: { marginBottom: 32 },
  scoreCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  percentageText: { fontSize: 76, fontWeight: "bold", color: "#000" },
  scoreLabel: {
    fontSize: 18,
    color: "#6B7280",
    fontWeight: "600",
    marginTop: 4,
  },
  statsContainer: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderLeftWidth: 7,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIcon: { fontSize: 18, marginRight: 12 },
  statInfo: { flex: 1 },
  statValue: { fontSize: 28, fontWeight: "bold", color: "#1F2937" },
  statLabel: { fontSize: 14, color: "#6B7280", fontWeight: "600" },
  buttonContainer: { width: "100%", alignItems: "center", marginTop: 20 },
  primaryButton: {
    paddingVertical: 14,
    paddingHorizontal: 70,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  quoteContainer: {
    flexDirection: "row",
    backgroundColor: "#EEF2FF",
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#C7D2FE",
    alignItems: "center",
  },
  quoteIcon: { fontSize: 24, marginRight: 12 },
  quoteText: {
    flex: 1,
    fontSize: 13,
    color: "#4338CA",
    fontStyle: "italic",
    lineHeight: 20,
  },
});
