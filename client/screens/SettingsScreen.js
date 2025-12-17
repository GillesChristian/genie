import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function SettingsScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Manage your account and preferences</Text>
      </View>

      {/* Settings Menu */}
      <View style={styles.content}>
        {/* Profile */}
        <TouchableOpacity 
          style={styles.menuCard}
          activeOpacity={0.7}
          onPress={() => navigation?.navigate("ProfileSettings")}
        >
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: "#DBEAFE" }]}>
              <Text style={styles.menuIcon}>👤</Text>
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Profile</Text>
              <Text style={styles.menuSubtitle}>Manage your personal information</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Notifications */}
        <TouchableOpacity 
          style={styles.menuCard}
          activeOpacity={0.7}
          onPress={() => navigation?.navigate("NotificationSettings")}
        >
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: "#FEF3C7" }]}>
              <Text style={styles.menuIcon}>🔔</Text>
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Notifications</Text>
              <Text style={styles.menuSubtitle}>Control your notification preferences</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Privacy and Security */}
        <TouchableOpacity 
          style={styles.menuCard}
          activeOpacity={0.7}
          onPress={() => navigation?.navigate("PrivacySettings")}
        >
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: "#E0E7FF" }]}>
              <Text style={styles.menuIcon}>🔒</Text>
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Privacy and Security</Text>
              <Text style={styles.menuSubtitle}>Protect your account and data</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* About */}
        <TouchableOpacity 
          style={styles.menuCard}
          activeOpacity={0.7}
          onPress={() => navigation?.navigate("AboutSettings")}
        >
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: "#D1FAE5" }]}>
              <Text style={styles.menuIcon}>ℹ️</Text>
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>About</Text>
              <Text style={styles.menuSubtitle}>App information and support</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Subscriptions */}
        <TouchableOpacity 
          style={styles.menuCard}
          activeOpacity={0.7}
          onPress={() => navigation?.navigate("SubscriptionSettings")}
        >
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: "#FCE7F3" }]}>
              <Text style={styles.menuIcon}>💎</Text>
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Subscriptions</Text>
              <Text style={styles.menuSubtitle}>Manage your premium plans</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 2, 
    backgroundColor: "#Fff",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 24,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  title: { 
    fontSize: 40, 
    fontWeight: "bold", 
    color: "#6B4EFF",
    marginBottom: 4,
    marginTop: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    fontWeight: "400",
  },
  content: {
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  menuCard: {
    backgroundColor: "#fff",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  menuIcon: {
    fontSize: 28,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  arrow: {
    fontSize: 32,
    color: "#D1D5DB",
    fontWeight: "300",
  },
  bottomSpacing: {
    height: 40,
  },
});