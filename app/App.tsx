import "./global.css";
import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { wakeServer } from "./src/api/client";
import { AuthProvider } from "./src/context/AuthContext";
import { loadThemeMode } from "./src/lib/theme";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  const { setColorScheme } = useColorScheme();

  useEffect(() => {
    wakeServer();
    loadThemeMode().then(setColorScheme);
  }, []);

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator />
        <StatusBar style="auto" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
