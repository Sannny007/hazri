import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { loadThemeMode, saveThemeMode, ThemeMode } from "../lib/theme";
import PressableScale from "./PressableScale";

const OPTIONS: {
  mode: ThemeMode;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}[] = [
  { mode: "light", icon: "sunny", label: "Light theme" },
  { mode: "dark", icon: "moon", label: "Dark theme" },
  { mode: "system", icon: "phone-portrait-outline", label: "System theme" },
];

type OptionProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  selected: boolean;
  onPress: () => void;
};

function ThemeOption({ icon, label, selected, onPress }: OptionProps) {
  const dark = useColorScheme().colorScheme === "dark";
  const idleBg = dark ? "rgba(255,255,255,0.08)" : "rgba(29,31,61,0.06)";
  const fill = useAnimatedStyle(() => ({
    backgroundColor: withTiming(selected ? "#FF5C35" : idleBg, {
      duration: 250,
    }),
  }));

  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={label}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={[
          { alignItems: "center", paddingVertical: 14, borderRadius: 18 },
          fill,
        ]}
      >
        <Ionicons
          name={icon}
          size={22}
          color={selected ? "#FFFFFF" : dark ? "#F2EDE3" : "#1D1F3D"}
        />
      </Animated.View>
    </PressableScale>
  );
}

export default function ThemeToggle() {
  const { setColorScheme } = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>("system");

  useEffect(() => {
    loadThemeMode().then(setMode);
  }, []);

  const pick = (m: ThemeMode) => {
    setMode(m);
    setColorScheme(m);
    saveThemeMode(m);
  };

  return (
    <View>
      <Text className="mb-2 text-sm text-ink/60 dark:text-paper/60">Theme</Text>
      <View style={{ flexDirection: "row", gap: 8 }}>
        {OPTIONS.map((o) => (
          <ThemeOption
            key={o.mode}
            icon={o.icon}
            label={o.label}
            selected={mode === o.mode}
            onPress={() => pick(o.mode)}
          />
        ))}
      </View>
    </View>
  );
}
