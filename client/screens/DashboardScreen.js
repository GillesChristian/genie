import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system/legacy";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DashboardScreen({ navigation, route }) {
  const [userName, setUserName] = useState("QuizUser");
  const [userId, setUserId] = useState(null);
  const [userToken, setUserToken] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      try {
        if (route?.params?.user) {
          setUserName(route.params.user.name);
          setUserId(route.params.user.id);
          setUserToken(route.params.userToken);
        } else {
          const savedUser = await AsyncStorage.getItem("user");
          const savedToken = await AsyncStorage.getItem("userToken");
          if (savedUser) {
            const parsedUser = JSON.parse(savedUser);
            setUserName(parsedUser.name || "User");
            setUserId(parsedUser.id);
          }
          if (savedToken) setUserToken(savedToken);
        }
      } catch (err) {
        console.log("Error loading user:", err);
      }
    };
    loadUser();
  }, [route]);

  const handleFileUpload = async () => {
    if (!userId || !userToken) {
      return Alert.alert(
        "Not authenticated",
        "Missing user or authentication token. Please sign in again."
      );
    }

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ],
      });

      if (result.type === "cancel") return;

      const fileUri = result.assets[0].uri;
      const fileName = result.assets[0].name;
      const pickedMime = result.mimeType || result.type || undefined;
      console.log(result);

      if (!fileUri) {
        return Alert.alert("Invalid file", "Selected file has no valid path");
      }

      const fileInfo = await FileSystem.getInfoAsync(fileUri);
      // fileInfo.size might be undefined on some platforms; check defensively
      if (fileInfo.size && fileInfo.size > 5 * 1024 * 1024) {
        return Alert.alert("File too large", "Please select a file under 5MB.");
      }

      if (!fileInfo.exists) {
        // If file doesn't appear to exist, warn but still attempt upload (some URIs like content:// may still work)
        console.warn("FileSystem reports file does not exist:", fileUri, fileInfo);
        // optional: you could attempt a copy/fallback here for content:// URIs
      }

      // extract text from file (pdf)
      

      const formData = new FormData();
      const mimeType = pickedMime || inferMimeFromName(fileName) || "application/octet-stream";
      formData.append("pdf", {
        uri: fileUri,
        name: fileName,
        type: mimeType,
      });
      formData.append("userId", String(userId));

      setIsUploading(true);
      const response = await fetch("http://192.168.100.151:5000/api/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${userToken}`,
          // DO NOT set Content-Type; let fetch set the multipart boundary
        },
        body: formData,
      });

      const text = await response.text();
      let data;
      try {
        data = text ? JSON.parse(text) : {};
      } catch (e) {
        data = { error: text || "Non-JSON response" };
      }

      if (!response.ok) {
        return Alert.alert("Upload failed", data.error || "Unknown error from server");
      }

      Alert.alert("Success", "File uploaded successfully!");
      console.log("Quiz data:", data.quiz);
      navigation.navigate("GenerateQuestions", {
        file: {
          name: fileName,
          size: fileInfo.size,
          path: data.filePath,
        },
        quiz: data.quiz,
      });
    } catch (error) {
      console.error("Upload error:", error);
      Alert.alert("Error", "Error uploading file");
    } finally {
      setIsUploading(false);
    }
  };

  // small helper to guess mime type from extension
  const inferMimeFromName = (name = "") => {
    const ext = name.split(".").pop()?.toLowerCase();
    if (!ext) return null;
    if (ext === "pdf") return "application/pdf";
    if (ext === "doc") return "application/msword";
    if (ext === "docx") return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    if (ext === "xlsx") return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    return null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
          <Image
            source={require("../assets/image.png")}
            style={styles.profileImage}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      {/* Greeting section */}
      <View style={styles.greetingSection}>
        <Text style={styles.greetingText}>Hello, {userName}</Text>
        <Text style={styles.subText}>
          Ready to transform your study materials into interactive quizzes?
        </Text>
      </View>

      <TouchableOpacity
        style={styles.uploadBox}
        onPress={handleFileUpload}
        disabled={isUploading}
      >
        {isUploading ? (
          <ActivityIndicator size="large" color="#6B4EFF" />
        ) : (
          <>
            <Image
              source={require("../assets/upload.png")}
              style={styles.uploadIcon}
            />
            <Text style={styles.uploadText}>
              <Text style={styles.clickText}>Click to upload </Text>
              or drag and drop
            </Text>
            <Text style={styles.fileInfo}>PDF, DOC, XLSX (max 5MB)</Text>
          </>
        )}
      </TouchableOpacity>
      {isUploading && (
        <ActivityIndicator size="large" color="#6B4EFF" style={{ marginTop: 20 }} />
      )}
      <View style={styles.tipsBox}>
        <Text style={styles.tipsTitle}>Tips for best result</Text>
        {[
          "Make sure your document text is clear and well-formatted before uploading.",
          "Use clear, well-formatted documents and upload actual text-based files.",
          "Keep your document under 5MB to ensure smooth upload and quick quiz generation.",
          "Upload content that covers one subject or chapter at a time for accurate question generation.",
        ].map((tip, index) => (
          <View style={styles.tipsRow} key={index}>
            <Image
              source={require("../assets/check.png")}
              style={styles.tipImage}
            />
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
    marginBottom: -10,
  },
  logo: { width: 120, height: 50 },
  profileImage: { width: 45, height: 45, borderRadius: 30 },
  divider: { height: 1, backgroundColor: "#E0E0E0", marginVertical: 15 },
  greetingSection: { alignItems: "center", marginVertical: 20 },
  greetingText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#755fdfff",
    marginTop: 15,
  },
  subText: {
    fontSize: 17,
    color: "#667085",
    textAlign: "center",
    marginTop: 5,
    paddingHorizontal: 10,
  },
  uploadBox: {
    borderWidth: 2,
    borderColor: "#EAECF0",
    borderRadius: 16,
    height: 170,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    marginBottom: 25,
    marginTop: 20,
  },
  uploadIcon: {
    width: 60,
    height: 60,
    borderRadius: 40,
    marginBottom: 10,
    marginTop: -10,
  },
  uploadText: { fontSize: 16, color: "#444" },
  clickText: { color: "#6B4EFF", fontWeight: "bold" },
  fileInfo: { marginTop: 8, color: "#888", fontSize: 14 },
  tipsBox: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#EAECF0",
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#344054",
    marginBottom: 12,
  },
  tipsRow: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
  tipImage: { width: 20, height: 20, borderRadius: 30, marginRight: 12 },
  tipText: { flex: 1, color: "#333", fontSize: 14, lineHeight: 22 },
});
