import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GlassBackdrop from "../components/GlassBackdrop";
import GlassTabBar from "../components/GlassTabBar";
import { AttendanceProvider } from "../context/AttendanceContext";
import { useAuth } from "../context/AuthContext";
import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { RootStackParamList, TabParamList } from "./types";
import ReminderSync from "../components/ReminderSync";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen";
import VerifyEmailScreen from "../screens/VerifyEmailScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

export default function RootNavigator() {
  const { status } = useAuth();
  if (status === "loading") {
    return (
      <View className="flex-1 items-center justify-center bg-paper dark:bg-ink">
        <ActivityIndicator color="#FF5C35" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {status === "signedIn" ? (
        <AttendanceProvider>
          <ReminderSync />
          <GlassBackdrop>
            <Tab.Navigator
              tabBar={(props) => <GlassTabBar {...props} />}
              screenOptions={{
                headerShown: false,
                sceneStyle: { backgroundColor: "transparent" },
              }}
            >
              <Tab.Screen name="Home" component={HomeScreen} />
              <Tab.Screen name="Settings" component={SettingsScreen} />
            </Tab.Navigator>
          </GlassBackdrop>
        </AttendanceProvider>
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Verify" component={VerifyEmailScreen} />
          <Stack.Screen name="Forgot" component={ForgotPasswordScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
