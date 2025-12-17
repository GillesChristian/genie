import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function ProfileSettingsScreen({ navigation }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Stephie Johnson");
  const [username, setUsername] = useState("stephie_j");
  const [email, setEmail] = useState("stephie@example.com");
  const [phone, setPhone] = useState("+237 670 123 456");
  const [bio, setBio] = useState("Passionate learner and quiz enthusiast");
  const [location, setLocation] = useState("Douala, Cameroon");

  const handleSave = () => setIsEditing(false);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <LinearGradient colors={["#8B5CF6", "#6B4EFF"]} style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>S</Text>
            </View>
            {isEditing && (
              <TouchableOpacity style={styles.cameraButton}></TouchableOpacity>
            )}
          </View>

          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>

          <TouchableOpacity
            style={styles.editToggle}
            onPress={() => setIsEditing(!isEditing)}
          >
            <Text style={styles.editText}>
              {isEditing ? "Cancel" : "Edit Profile"}
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Information Card */}
        <View style={styles.infoCard}>
          {[
            { label: "Full Name", icon: "👤", value: name, setter: setName },
            {
              label: "Username",
              icon: "@",
              value: username,
              setter: setUsername,
            },
            { label: "Phone", icon: "📱", value: phone, setter: setPhone },
            {
              label: "Location",
              icon: "📍",
              value: location,
              setter: setLocation,
            },
          ].map((field, index) => (
            <View key={index} style={styles.inputGroup}>
              <Text style={styles.label}>{field.label}</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.inputIcon}>{field.icon}</Text>
                <TextInput
                  style={styles.input}
                  value={field.value}
                  onChangeText={field.setter}
                  editable={isEditing}
                  placeholder={`Enter ${field.label}`}
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>
          ))}

          {/* Email (non-editable) */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <View style={[styles.inputContainer, styles.disabledInput]}>
              <Text style={styles.inputIcon}>✉️</Text>
              <TextInput
                style={[styles.input, { color: "#9CA3AF" }]}
                value={email}
                editable={false}
              />
            </View>
          </View>

          {/* Bio */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Bio</Text>
            <TextInput
              style={[styles.textArea, isEditing && styles.textAreaActive]}
              value={bio}
              onChangeText={setBio}
              editable={isEditing}
              multiline
              numberOfLines={3}
              placeholder="Write something about yourself"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Save Button */}
        {isEditing && (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>💾 Save Changes</Text>
          </TouchableOpacity>
        )}

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>🚪 Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#Fff" },

  header: {
    paddingTop: 90,
    paddingBottom: 30,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backIcon: {
    position: "absolute",
    left: -180,
    top: -30,
    fontSize: 30,
    color: "white",
  },
  avatarContainer: { marginBottom: 10 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 55,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: 40, fontWeight: "bold", color: "#6B4EFF" },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#6B4EFF",
    borderRadius: 18,
    padding: 6,
  },
  cameraIcon: { color: "#fff", fontSize: 16 },
  name: {
    fontSize: 30,
    fontWeight: "700",
    color: "#fff",
    marginTop: 4,
    marginBottom: 7,
  },
  email: { fontSize: 17, color: "#E0E7FF", marginBottom: 10 },
  editToggle: {
    marginTop: 10,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editText: { color: "#6D28D9", fontWeight: "600", fontSize: 14 },

  infoCard: {
    backgroundColor: "#fff",
    margin: 16,
    borderColor: "#E5E7EB",
    borderWidth: 1,
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "600", color: "#4B5563", marginBottom: 6 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  inputIcon: { marginRight: 8, fontSize: 18 },
  input: { flex: 1, fontSize: 16, color: "#1F2937", paddingVertical: 10 },
  disabledInput: { opacity: 0.6 },
  textArea: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    fontSize: 15,
    color: "#1F2937",
    padding: 12,
    minHeight: 80,
  },
  textAreaActive: { borderColor: "#8B5CF6", backgroundColor: "#fff" },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4B5563",
    marginHorizontal: 20,
    marginTop: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    margin: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    alignItems: "center",
    padding: 18,
    marginHorizontal: 4,
    elevation: 2,
  },
  statValue: { fontSize: 22, fontWeight: "700", color: "#8B5CF6" },
  statLabel: { fontSize: 12, color: "#6B7280", marginTop: 4 },

  saveButton: {
    backgroundColor: "#8B5CF6",
    marginHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  saveButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },

  logoutButton: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#FECACA",
    marginHorizontal: 20,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 40,
  },
  logoutText: { color: "#DC2626", fontWeight: "700", fontSize: 16 },
});
