// SubscriptionSettingsScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function SubscriptionSettingsScreen({ navigation }) {
  const [selectedPlan, setSelectedPlan] = useState("free"); // Current user plan

  const plans = [
    {
      id: "free",
      name: "Free",
      price: "$0",
      period: "forever",
      color: "#6B7280",
      bgColor: "#F3F4F6",
      features: [
        { text: "5 quizzes per month", included: true },
        { text: "Basic question types", included: true },
        { text: "Standard difficulty levels", included: true },
        { text: "Email support", included: true },
        { text: "Basic analytics", included: true },
        { text: "Ads supported", included: true },
        { text: "Advanced analytics", included: false },
        { text: "Priority support", included: false },
        { text: "Custom branding", included: false },
      ],
    },
    {
      id: "standard",
      name: "Standard",
      price: "$9.99",
      period: "per month",
      color: "#3B82F6",
      bgColor: "#EFF6FF",
      badge: "POPULAR",
      features: [
        { text: "50 quizzes per month", included: true },
        { text: "All question types", included: true },
        { text: "All difficulty levels", included: true },
        { text: "Priority email support", included: true },
        { text: "Advanced analytics", included: true },
        { text: "No ads", included: true },
        { text: "Export results", included: true },
        { text: "Custom themes", included: true },
        { text: "Custom branding", included: false },
      ],
    },
    {
      id: "premium",
      name: "Premium",
      price: "$19.99",
      period: "per month",
      color: "#8B5CF6",
      bgColor: "#F5F3FF",
      badge: "BEST VALUE",
      features: [
        { text: "Unlimited quizzes", included: true },
        { text: "All question types", included: true },
        { text: "All difficulty levels", included: true },
        { text: "24/7 priority support", included: true },
        { text: "Advanced analytics & insights", included: true },
        { text: "No ads", included: true },
        { text: "Export & share results", included: true },
        { text: "Custom themes & branding", included: true },
        { text: "API access", included: true },
        { text: "Early access to features", included: true },
      ],
    },
  ];

  const handleSelectPlan = (planId) => {
    if (planId === selectedPlan) return;
    // Handle plan selection/upgrade
    console.log("Selected plan:", planId);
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
        <Text style={styles.headerTitle}>Subscriptions</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>Choose Your Plan</Text>
          <Text style={styles.subtitle}>
            Unlock more features and take your learning to the next level
          </Text>
        </View>

        {/* Current Plan Info */}
        {selectedPlan && (
          <View style={styles.currentPlanBox}>
            <View style={styles.currentPlanIcon}>
              <Text style={styles.currentPlanIconText}>✨</Text>
            </View>
            <View style={styles.currentPlanInfo}>
              <Text style={styles.currentPlanLabel}>Current Plan</Text>
              <Text style={styles.currentPlanName}>
                {plans.find((p) => p.id === selectedPlan)?.name}
              </Text>
            </View>
          </View>
        )}

        {/* Plans */}
        <View style={styles.plansContainer}>
          {plans.map((plan) => {
            const isCurrentPlan = plan.id === selectedPlan;
            const isPremium = plan.id === "premium";

            return (
              <View
                key={plan.id}
                style={[
                  styles.planCard,
                  isCurrentPlan && styles.planCardActive,
                  isPremium && styles.planCardPremium,
                ]}
              >
                {/* Badge */}
                {plan.badge && (
                  <View style={[styles.badge, { backgroundColor: plan.color }]}>
                    <Text style={styles.badgeText}>{plan.badge}</Text>
                  </View>
                )}

                {/* Plan Header */}
                <View style={styles.planHeader}>
                  <View
                    style={[
                      styles.planIconContainer,
                      { backgroundColor: plan.bgColor },
                    ]}
                  >
                    <Text style={styles.planIcon}>
                      {plan.id === "free"
                        ? "🆓"
                        : plan.id === "standard"
                        ? "⭐"
                        : "👑"}
                    </Text>
                  </View>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <View style={styles.priceContainer}>
                    <Text style={styles.price}>{plan.price}</Text>
                    <Text style={styles.period}>{plan.period}</Text>
                  </View>
                </View>

                {/* Features List */}
                <View style={styles.featuresContainer}>
                  {plan.features.map((feature, index) => (
                    <View key={index} style={styles.featureRow}>
                      <View
                        style={[
                          styles.featureIcon,
                          !feature.included && styles.featureIconDisabled,
                        ]}
                      >
                        <Text style={styles.featureIconText}>
                          {feature.included ? "✓" : "✕"}
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.featureText,
                          !feature.included && styles.featureTextDisabled,
                        ]}
                      >
                        {feature.text}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Action Button */}
                <TouchableOpacity
                  style={[
                    styles.planButton,
                    isCurrentPlan && styles.planButtonCurrent,
                    {
                      backgroundColor: isCurrentPlan
                        ? plan.bgColor
                        : plan.color,
                    },
                  ]}
                  onPress={() => handleSelectPlan(plan.id)}
                  activeOpacity={0.8}
                  disabled={isCurrentPlan}
                >
                  <Text
                    style={[
                      styles.planButtonText,
                      isCurrentPlan && { color: plan.color },
                    ]}
                  >
                    {isCurrentPlan
                      ? "Current Plan"
                      : plan.id === "free"
                      ? "Downgrade"
                      : "Upgrade Now"}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* Features Comparison */}
        <View style={styles.comparisonSection}>
          <Text style={styles.comparisonTitle}>Compare Plans</Text>
          <View style={styles.comparisonCard}>
            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonLabel}>Quizzes per month</Text>
              <View style={styles.comparisonValues}>
                <Text style={styles.comparisonValue}>5</Text>
                <Text style={styles.comparisonValue}>50</Text>
                <Text
                  style={[
                    styles.comparisonValue,
                    styles.comparisonValueHighlight,
                  ]}
                >
                  ∞
                </Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonLabel}>Support</Text>
              <View style={styles.comparisonValues}>
                <Text style={styles.comparisonValue}>Email</Text>
                <Text style={styles.comparisonValue}>Priority</Text>
                <Text
                  style={[
                    styles.comparisonValue,
                    styles.comparisonValueHighlight,
                  ]}
                >
                  24/7
                </Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonLabel}>Analytics</Text>
              <View style={styles.comparisonValues}>
                <Text style={styles.comparisonValue}>Basic</Text>
                <Text style={styles.comparisonValue}>Advanced</Text>
                <Text
                  style={[
                    styles.comparisonValue,
                    styles.comparisonValueHighlight,
                  ]}
                >
                  Pro
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>FAQs</Text>

          <View style={styles.faqCard}>
            <Text style={styles.faqQuestion}>Can I cancel anytime?</Text>
            <Text style={styles.faqAnswer}>
              Yes, you can cancel your subscription at any time. Your access
              will continue until the end of your billing period.
            </Text>
          </View>

          <View style={styles.faqCard}>
            <Text style={styles.faqQuestion}>Can I switch plans?</Text>
            <Text style={styles.faqAnswer}>
              Absolutely! You can upgrade or downgrade your plan at any time.
              Changes take effect immediately.
            </Text>
          </View>

          <View style={styles.faqCard}>
            <Text style={styles.faqQuestion}>Is there a refund policy?</Text>
            <Text style={styles.faqAnswer}>
              We offer a 30-day money-back guarantee. If you're not satisfied,
              contact us for a full refund.
            </Text>
          </View>
        </View>

        {/* Trust Indicators */}
        <View style={styles.trustSection}>
          <View style={styles.trustItem}>
            <Text style={styles.trustIcon}>🔒</Text>
            <Text style={styles.trustText}>Secure Payment</Text>
          </View>
          <View style={styles.trustItem}>
            <Text style={styles.trustIcon}>✓</Text>
            <Text style={styles.trustText}>Cancel Anytime</Text>
          </View>
          <View style={styles.trustItem}>
            <Text style={styles.trustIcon}>💳</Text>
            <Text style={styles.trustText}>No Hidden Fees</Text>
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
    backgroundColor: "#Fff",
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
  scrollContent: {
    paddingBottom: 20,
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
  },
  currentPlanBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FDF4",
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#BBF7D0",
  },
  currentPlanIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  currentPlanIconText: {
    fontSize: 22,
  },
  currentPlanInfo: {
    flex: 1,
  },
  currentPlanLabel: {
    fontSize: 13,
    color: "#15803D",
    fontWeight: "600",
    marginBottom: 2,
  },
  currentPlanName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#15803D",
  },
  plansContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  planCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    position: "relative",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  planCardActive: {
    borderColor: "#10B981",
    backgroundColor: "#F0FDF4",
  },
  planCardPremium: {
    borderColor: "#8B5CF6",
    shadowColor: "#8B5CF6",
    shadowOpacity: 0.2,
  },
  badge: {
    position: "absolute",
    top: -10,
    right: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },
  planHeader: {
    alignItems: "center",
    marginBottom: 24,
  },
  planIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  planIcon: {
    fontSize: 36,
  },
  planName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  price: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#1F2937",
  },
  period: {
    fontSize: 15,
    color: "#6B7280",
    marginLeft: 6,
  },
  featuresContainer: {
    marginBottom: 24,
    gap: 12,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  featureIconDisabled: {
    backgroundColor: "#E5E7EB",
  },
  featureIconText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
  },
  featureText: {
    fontSize: 15,
    color: "#1F2937",
    flex: 1,
    lineHeight: 22,
  },
  featureTextDisabled: {
    color: "#9CA3AF",
    textDecorationLine: "line-through",
  },
  planButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  planButtonCurrent: {
    shadowOpacity: 0,
    elevation: 0,
  },
  planButtonText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#fff",
  },
  comparisonSection: {
    paddingHorizontal: 20,
    marginTop: 32,
  },
  comparisonTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 16,
  },
  comparisonCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  comparisonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  comparisonLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
    flex: 1,
  },
  comparisonValues: {
    flexDirection: "row",
    gap: 24,
    alignItems: "center",
  },
  comparisonValue: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
    width: 50,
    textAlign: "center",
  },
  comparisonValueHighlight: {
    color: "#8B5CF6",
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
  },
  faqSection: {
    paddingHorizontal: 20,
    marginTop: 32,
  },
  faqTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 16,
  },
  faqCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 18,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  trustSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginTop: 32,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  trustItem: {
    alignItems: "center",
  },
  trustIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  trustText: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "600",
  },
  bottomSpacing: {
    height: 40,
  },
});
