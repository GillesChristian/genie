// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Import screens
import SplashScreen from "../../client/screens/SplashScreen.js";
import LoginScreen from "../../client/screens/LoginScreen.js";
import SignupScreen from "../../client/screens/SignupScreen.js";
import ForgotPasswordScreen from "../../client/screens/ForgotPasswordScreen.js";
import DashboardScreen from "../../client/screens/DashboardScreen.js";
import SettingsScreen from "../../client/screens/SettingsScreen.js";
import QuizHistoryScreen from "../../client/screens/QuizHistoryScreen.js";
import GenerateQuestionsScreen from "../../client/screens/GenerateQuestionsScreen.js";
import SummaryScreen from "../../client/screens/SummaryScreen.js";
import QuestionsScreen from "../../client/screens/QuestionsScreen.js";
import QuizScreen from "../../client/screens/QuizScreen.js";
import ScoreScreen from "../../client/screens/ScoreScreen.js";
import ProfileSettings from "../../client/screens/ProfileSettings.js";
import NotificationSettings from "../../client/screens/NotificationSettings.js";
import PrivacySettings from "../../client/screens/PrivacySettings.js";
import AboutSettings from "../../client/screens/AboutSettings.js";
import SubscriptionSettings from "../../client/screens/SubscriptionSettings.js";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator
function BottomTabs({ route }) {
  // ---- Receive user and token from route.params ----
  const { user, userToken } = route.params || {};

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "Dashboard")
            iconName = focused ? "home" : "home-outline";
          else if (route.name === "Settings")
            iconName = focused ? "settings" : "settings-outline";
          else if (route.name === "History")
            iconName = focused ? "time" : "time-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#6B4EFF",
        tabBarInactiveTintColor: "gray",
      })}
    >
      {/* ---- Pass user and userToken to DashboardScreen ---- */}
      <Tab.Screen
        name="Dashboard"
        children={(props) => <DashboardScreen {...props} user={user} userToken={userToken} />}
      />
      <Tab.Screen name="History" component={QuizHistoryScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

// Main App Navigation
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        
        {/* ---- Pass params from login to bottom tabs ---- */}
        <Stack.Screen name="HomeTabs" component={BottomTabs} />
        
        <Stack.Screen name="GenerateQuestions" component={GenerateQuestionsScreen} />
        <Stack.Screen name="Summary" component={SummaryScreen} />
        <Stack.Screen name="QuestionsScreen" component={QuestionsScreen} />
        <Stack.Screen name="QuizScreen" component={QuizScreen} />
        <Stack.Screen name="ScoreScreen" component={ScoreScreen} />
        <Stack.Screen name="ProfileSettings" component={ProfileSettings} />
        <Stack.Screen name="NotificationSettings" component={NotificationSettings} />
        <Stack.Screen name="PrivacySettings" component={PrivacySettings} />
        <Stack.Screen name="AboutSettings" component={AboutSettings} />
        <Stack.Screen name="SubscriptionSettings" component={SubscriptionSettings} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
