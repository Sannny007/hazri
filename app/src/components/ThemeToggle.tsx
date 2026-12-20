import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";

type Mode = "light" | "dark" | "system";

const OPTIONS: {
  mode: Mode;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}[] = [
  { mode: "light", icon: "sunny", label: "Light theme" },
  { mode: "dark", icon: "moon", label: "Dark theme" },
  { mode: "system", icon: "phone-portrait-outline", label: "System theme" },
];

export default function ThemeToggle() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [mode, setMode] = useState<Mode>("system");

  const pick = (m: Mode) => {
    setMode(m);
    setColorScheme(m);
  };

  const idleColor = colorScheme === "dark" ? "#F2EDE3" : "#1D1F3D";

  return (
    <View>
      <Text className="mb-2 text-sm text-ink/60 dark:text-paper/60">Theme</Text>
      <View className="flex-row gap-2">
        {OPTIONS.map(({ mode: m, icon, label }) => (
          <Pressable
            key={m}
            onPress={() => pick(m)}
            accessibilityLabel={label}
            className={`flex-1 items-center rounded-2xl py-3 ${
              mode === m ? "bg-brand" : "bg-white dark:bg-white/10"
            }`}
          >
            <Ionicons
              name={icon}
              size={22}
              color={mode === m ? "#FFFFFF" : idleColor}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
}
