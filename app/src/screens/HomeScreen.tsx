import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { useColorScheme } from "nativewind";
import { API_URL } from "../config";

type Mode = "light" | "dark" | "system";
const MODES: Mode[] = ["light", "dark", "system"];

export default function HomeScreen() {
  const { setColorScheme } = useColorScheme();
  const [mode, setMode] = useState<Mode>("system");
  const [server, setServer] = useState<"checking" | "online" | "offline">(
    "checking",
  );

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => setServer(res.ok ? "online" : "offline"))
      .catch(() => setServer("offline"));
  }, []);

  const pickMode = (m: Mode) => {
    setMode(m);
    setColorScheme(m);
  };

  return (
    <View className="flex-1 bg-paper px-6 pt-16 dark:bg-ink">
      {/* Header: logo + name */}
      <View className="flex-row items-center gap-3">
        <Image
          source={require("../../assets/icon.png")}
          className="h-14 w-14 rounded-2xl"
        />
        <View>
          <Text className="text-2xl font-bold text-ink dark:text-paper">
            Hazri
          </Text>
          <Text className="text-sm text-ink/60 dark:text-paper/60">
            Calm attendance tracking
          </Text>
        </View>
      </View>
      <View className="mt-8 rounded-3xl bg-white p-6 dark:bg-white/10">
        <Text className="text-sm text-ink/60 dark:text-paper/60">
          Attendance
        </Text>
        <Text className="mt-1 text-5xl font-bold text-brand">--%</Text>
        <Text className="mt-2 text-ink/60 dark:text-paper/60">
          Coming in Milestone 3
        </Text>
      </View>

      <Text className="mb-2 mt-8 text-sm text-ink/60 dark:text-paper/60">
        Theme
      </Text>
      <View className="flex-row gap-2">
        {MODES.map((m) => (
          <Pressable
            key={m}
            onPress={() => pickMode(m)}
            className={`flex-1 items-center rounded-2xl py-3 ${
              mode === m ? "bg-brand" : "bg-white dark:bg-white/10"
            }`}
          >
            <Text
              className={
                mode === m
                  ? "font-semibold text-white"
                  : "text-ink dark:text-paper"
              }
            >
              {m[0].toUpperCase() + m.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text className="mt-6 text-ink/60 dark:text-paper/60">
        Server: {server}
      </Text>

      <Text className="absolute bottom-8 self-center text-xs text-ink/50 dark:text-paper/50">
        Built with ☕ and curiosity by Sanny Kumar Sharma
      </Text>
    </View>
  );
}
