import AsyncStorage from "@react-native-async-storage/async-storage";

export type ThemeMode = "light" | "dark" | "system";
const KEY = "hazri:theme";

export async function loadThemeMode(): Promise<ThemeMode> {
  try {
    const saved = await AsyncStorage.getItem(KEY);
    if (saved === "light" || saved === "dark" || saved === "system")
      return saved;
  } catch {
    // unreadable: fall back to system
  }
  return "system";
}

export const saveThemeMode = (mode: ThemeMode) =>
  AsyncStorage.setItem(KEY, mode).catch(() => {});
