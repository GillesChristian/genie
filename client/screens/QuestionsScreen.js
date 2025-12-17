import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Switch,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

export default function QuestionsScreen({ route }) {
  const {
    questions: receivedQuestions = [],
    quiz,
    mode,
    questionType,
  } = route.params || {};
  const [showAnswers, setShowAnswers] = useState(false);

  // Helper to normalize option/answer strings for comparison
  const normalize = (s) => {
    if (s == null) return "";
    return String(s)
      .replace(/[^A-Za-z0-9]/g, "")
      .toLowerCase();
  };

  // Format questions from backend
  const questions = receivedQuestions.map((q, i) => {
    const options = typeof q.options === 'string' ? JSON.parse(q.options) : q.options;
    return {
      id: q.id || i + 1,
      question: q.question,
      options: Array.isArray(options) && options.length > 0 
        ? options.map((opt, idx) => ({
            label: String.fromCharCode(65 + idx), // A, B, C, D
            text: opt,
          }))
        : [],
      correct: q.answer,
      answer: q.answer,
    };
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Generated Questions</Text>

        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Show Answers</Text>
          <Switch value={showAnswers} onValueChange={setShowAnswers} />
        </View>
      </View>

      {/* Questions list */}
      <View style={styles.list}>
        {questions.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.question}>
              {item.id}. {item.question}
            </Text>

            {questionType === "mcq" ? (
              <View style={styles.optionsWrap}>
                {item.options.map((opt) => {
                  const isCorrect =
                    normalize(opt.label) === normalize(item.correct);
                  return (
                    <View
                      key={opt.label}
                      style={[
                        styles.option,
                        showAnswers && isCorrect ? styles.correctOption : null,
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionLabel,
                          showAnswers && isCorrect
                            ? styles.correctOptionText
                            : null,
                        ]}
                      >
                        {opt.label}.
                      </Text>
                      <Text
                        style={[
                          styles.optionText,
                          showAnswers && isCorrect
                            ? styles.correctOptionText
                            : null,
                        ]}
                      >
                        {opt.text}
                      </Text>
                    </View>
                  );
                })}
                {/* when showAnswers is true, show explanation */}
                {showAnswers && (
                  <View style={styles.explanation}>
                    <Text style={styles.explanationLabel}>Answer</Text>
                    <Text style={styles.explanationText}>{item.answer}</Text>
                  </View>
                )}
              </View>
            ) : (
              // Open-ended: show answer only when toggled
              <View>
                <View style={styles.openBox}>
                  <Text style={styles.openPlaceholder}>
                    Your answer here...
                  </Text>
                </View>

                {showAnswers && (
                  <View style={styles.explanation}>
                    <Text style={styles.explanationLabel}>
                      Suggested answer
                    </Text>
                    <Text style={styles.explanationText}>{item.answer}</Text>
                  </View>
                )}
              </View>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 10,
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  toggleLabel: { fontSize: 16, fontWeight: "600", color: "#374151" },

  list: { paddingHorizontal: 20, paddingTop: 10 },
  card: {
    backgroundColor: "#FBFCFE",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#EEF2FF",
  },
  question: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111827",
  },

  optionsWrap: { gap: 8 },
  option: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 8,
  },
  optionLabel: { width: 28, fontWeight: "700", color: "#374151" },
  optionText: { flex: 1, color: "#1F2937" },

  // highlight for correct option
  correctOption: {
    backgroundColor: "#D1FAE5",
    borderColor: "#10B981",
  },
  correctOptionText: {
    color: "#065F46",
    fontWeight: "700",
  },

  explanation: {
    marginTop: 8,
    backgroundColor: "#F8FAFF",
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E6F0FF",
  },
  explanationLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#475569",
    marginBottom: 6,
  },
  explanationText: { fontSize: 14, color: "#0F172A" },

  openBox: {
    minHeight: 100,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
    padding: 12,
    justifyContent: "center",
  },
  openPlaceholder: { color: "#9CA3AF" },
});
