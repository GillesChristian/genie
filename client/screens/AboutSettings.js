import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
} from "react-native";

export default function AboutSettingsScreen({ navigation }) {
  const handleOpenLink = (url) => {
    Linking.openURL(url);
  };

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
        <Text style={styles.headerTitle}>About</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* App Info Section */}
        <View style={styles.appInfoSection}>
          <View style={styles.appIconContainer}>
            <Text style={styles.appIcon}>📚</Text>
          </View>
          <Text style={styles.appName}>QuizGenie</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appDescription}>
            Transform your study materials into interactive quizzes
          </Text>
        </View>

        {/* Help & Support Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>❓</Text>
            <Text style={styles.sectionTitle}>Help & Support</Text>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => navigation?.navigate("FAQ")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#DBEAFE" }]}>
                  <Text style={styles.menuIcon}>💬</Text>
                </View>
                <Text style={styles.menuLabel}>FAQ</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => navigation?.navigate("ContactSupport")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#D1FAE5" }]}>
                  <Text style={styles.menuIcon}>📧</Text>
                </View>
                <Text style={styles.menuLabel}>Contact Support</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => navigation?.navigate("Tutorial")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FEF3C7" }]}>
                  <Text style={styles.menuIcon}>🎓</Text>
                </View>
                <Text style={styles.menuLabel}>Tutorial</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => navigation?.navigate("ReportBug")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FED7AA" }]}>
                  <Text style={styles.menuIcon}>🐛</Text>
                </View>
                <Text style={styles.menuLabel}>Report a Bug</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Legal Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>⚖️</Text>
            <Text style={styles.sectionTitle}>Legal</Text>
          </View>

          <View style={styles.card}>
            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => navigation?.navigate("TermsOfService")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#E0E7FF" }]}>
                  <Text style={styles.menuIcon}>📋</Text>
                </View>
                <Text style={styles.menuLabel}>Terms of Service</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => navigation?.navigate("PrivacyPolicy")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FCE7F3" }]}>
                  <Text style={styles.menuIcon}>🔒</Text>
                </View>
                <Text style={styles.menuLabel}>Privacy Policy</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => navigation?.navigate("Licenses")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#D1FAE5" }]}>
                  <Text style={styles.menuIcon}>📜</Text>
                </View>
                <Text style={styles.menuLabel}>Open Source Licenses</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Social & Community Section */}
        <View style={styles.section}>
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => handleOpenLink("https://twitter.com/quizmaster")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#DBEAFE" }]}>
                  <Text style={styles.menuIcon}>🐦</Text>
                </View>
                <Text style={styles.menuLabel}>Follow us on Twitter</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => handleOpenLink("https://instagram.com/quizmaster")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FCE7F3" }]}>
                  <Text style={styles.menuIcon}>📷</Text>
                </View>
                <Text style={styles.menuLabel}>Follow us on Instagram</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => handleOpenLink("https://facebook.com/quizmaster")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#E0E7FF" }]}>
                  <Text style={styles.menuIcon}>👥</Text>
                </View>
                <Text style={styles.menuLabel}>Like us on Facebook</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => handleOpenLink("https://quizmaster.com")}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FED7AA" }]}>
                  <Text style={styles.menuIcon}>🌍</Text>
                </View>
                <Text style={styles.menuLabel}>Visit our Website</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Rate & Share Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>⭐</Text>
            <Text style={styles.sectionTitle}>Rate & Share</Text>
          </View>

          <View style={styles.card}>
            <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#FEF3C7" }]}>
                  <Text style={styles.menuIcon}>⭐</Text>
                </View>
                <Text style={styles.menuLabel}>Rate us on App Store</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
              <View style={styles.menuLeft}>
                <View style={[styles.iconBox, { backgroundColor: "#D1FAE5" }]}>
                  <Text style={styles.menuIcon}>📤</Text>
                </View>
                <Text style={styles.menuLabel}>Share with Friends</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Credits Section */}
        <View style={styles.creditsSection}>
          <Text style={styles.creditsTitle}>
            Made with ❤️ by QuizGenie Team
          </Text>
          <Text style={styles.creditsText}>
            © 2025 QuizMaster. All rights reserved.
          </Text>
          <Text style={styles.creditsSubtext}>
            Empowering learners worldwide
          </Text>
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
  appInfoSection: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    marginBottom: 20,
  },
  appIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 24,
    backgroundColor: "#EDE9FE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  appIcon: {
    fontSize: 50,
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 6,
  },
  appVersion: {
    fontSize: 15,
    color: "#8B5CF6",
    fontWeight: "600",
    marginBottom: 12,
  },
  appDescription: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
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
  menuLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  arrow: {
    fontSize: 28,
    color: "#D1D5DB",
    fontWeight: "300",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginLeft: 74,
  },
  creditsSection: {
    alignItems: "center",
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
  creditsTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
    textAlign: "center",
  },
  creditsText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
    textAlign: "center",
  },
  creditsSubtext: {
    fontSize: 13,
    color: "#9CA3AF",
    fontStyle: "italic",
    textAlign: "center",
  },
  bottomSpacing: {
    height: 40,
  },
});
