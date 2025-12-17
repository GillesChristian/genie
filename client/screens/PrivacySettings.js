// PrivacySettingsScreen.js
import React, { useState } from "react";
import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function PrivacySettingsScreen({ navigation }) {
  const [profileVisible, setProfileVisible] = useState(true);
  const [showActivity, setShowActivity] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [biometricAuth, setBiometricAuth] = useState(true);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy & Security</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Account Security Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🔐</Text>
            <Text style={styles.sectionTitle}>Account Security</Text>
          </View>
          
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => navigation?.navigate("ChangePassword")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#DBEAFE" }]}>
                  <Text style={styles.menuIcon}>🔑</Text>
                </View>
                <View style={styles.menuInfo}>
                  <Text style={styles.menuLabel}>Change Password</Text>
                  <Text style={styles.menuDescription}>Update your password</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FEF3C7" }]}>
                  <Text style={styles.menuIcon}>🔢</Text>
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Two-Factor Authentication</Text>
                  <Text style={styles.settingDescription}>
                    Add extra layer of security
                  </Text>
                </View>
              </View>
              <Switch 
                value={twoFactorAuth} 
                onValueChange={setTwoFactorAuth}
                trackColor={{ false: "#E5E7EB", true: "#C4B5FD" }}
                thumbColor={twoFactorAuth ? "#8B5CF6" : "#9CA3AF"}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#E0E7FF" }]}>
                  <Text style={styles.menuIcon}>👆</Text>
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Biometric Authentication</Text>
                  <Text style={styles.settingDescription}>
                    Use fingerprint or face ID
                  </Text>
                </View>
              </View>
              <Switch 
                value={biometricAuth} 
                onValueChange={setBiometricAuth}
                trackColor={{ false: "#E5E7EB", true: "#C4B5FD" }}
                thumbColor={biometricAuth ? "#8B5CF6" : "#9CA3AF"}
              />
            </View>
          </View>
        </View>

        {/* Privacy Settings Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>👁️</Text>
            <Text style={styles.sectionTitle}>Privacy</Text>
          </View>
          
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#D1FAE5" }]}>
                  <Text style={styles.menuIcon}>👤</Text>
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Public Profile</Text>
                  <Text style={styles.settingDescription}>
                    Make your profile visible to others
                  </Text>
                </View>
              </View>
              <Switch 
                value={profileVisible} 
                onValueChange={setProfileVisible}
                trackColor={{ false: "#E5E7EB", true: "#C4B5FD" }}
                thumbColor={profileVisible ? "#8B5CF6" : "#9CA3AF"}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FCE7F3" }]}>
                  <Text style={styles.menuIcon}>📊</Text>
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Show Activity Status</Text>
                  <Text style={styles.settingDescription}>
                    Let others see your quiz activity
                  </Text>
                </View>
              </View>
              <Switch 
                value={showActivity} 
                onValueChange={setShowActivity}
                trackColor={{ false: "#E5E7EB", true: "#C4B5FD" }}
                thumbColor={showActivity ? "#8B5CF6" : "#9CA3AF"}
              />
            </View>
          </View>
        </View>

        {/* Data Management Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>💾</Text>
            <Text style={styles.sectionTitle}>Data Management</Text>
          </View>
          
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.menuRow}
              activeOpacity={0.7}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FED7AA" }]}>
                  <Text style={styles.menuIcon}>📥</Text>
                </View>
                <View style={styles.menuInfo}>
                  <Text style={styles.menuLabel}>Download Your Data</Text>
                  <Text style={styles.menuDescription}>Get a copy of your information</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity 
              style={styles.menuRow}
              activeOpacity={0.7}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FEE2E2" }]}>
                  <Text style={styles.menuIcon}>🗑️</Text>
                </View>
                <View style={styles.menuInfo}>
                  <Text style={styles.menuLabel}>Delete Account</Text>
                  <Text style={styles.menuDescription}>Permanently delete your account</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Connected Apps Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🔗</Text>
            <Text style={styles.sectionTitle}>Connected Apps</Text>
          </View>
          
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.menuRow}
              activeOpacity={0.7}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#E0E7FF" }]}>
                  <Text style={styles.menuIcon}>🔌</Text>
                </View>
                <View style={styles.menuInfo}>
                  <Text style={styles.menuLabel}>Manage Connected Apps</Text>
                  <Text style={styles.menuDescription}>Review app permissions</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Security Alert */}
        <View style={styles.alertBox}>
          <Text style={styles.alertIcon}>⚠️</Text>
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>Keep Your Account Safe</Text>
            <Text style={styles.alertText}>
              Enable two-factor authentication and use a strong password to protect your account
            </Text>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 28,
    color: "#1F2937",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  menuIcon: {
    fontSize: 22,
  },
  menuInfo: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  menuDescription: {
    fontSize: 13,
    color: "#6B7280",
  },
  arrow: {
    fontSize: 28,
    color: "#D1D5DB",
    fontWeight: "300",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 16,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginLeft: 74,
  },
  alertBox: {
    flexDirection: "row",
    backgroundColor: "#FEF3C7",
    marginHorizontal: 20,
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FDE68A",
  },
  alertIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#92400E",
    marginBottom: 4,
  },
  alertText: {
    fontSize: 13,
    color: "#92400E",
    lineHeight: 18,
  },
  bottomSpacing: {
    height: 40,
  },
});