import { Text, View } from "react-native";
import { useColorScheme } from "nativewind";
import AnimatedNumber from "./AnimatedNumber";

type Props = { label: string; value: number; color?: string };

export default function CountTile({ label, value, color }: Props) {
  const dark = useColorScheme().colorScheme === "dark";

  return (
    <View
      style={{
        width: "48%",
        borderRadius: 20,
        padding: 14,
        backgroundColor: dark
          ? "rgba(255,255,255,0.07)"
          : "rgba(255,255,255,0.55)",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        {color && (
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: color,
            }}
          />
        )}
        <Text className="text-xs text-ink/60 dark:text-paper/60">{label}</Text>
      </View>
      <AnimatedNumber
        value={value}
        className="mt-1 text-2xl font-bold text-ink dark:text-paper"
      />
    </View>
  );
}
