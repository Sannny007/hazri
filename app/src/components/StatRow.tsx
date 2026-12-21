import { Text, View } from "react-native";
import AnimatedNumber from "./AnimatedNumber";

type Props = { label: string; value: number; color: string };

export default function StatRow({ label, value, color }: Props) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <View
        style={{
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: color,
        }}
      />
      <Text className="ml-2 flex-1 text-sm text-ink/70 dark:text-paper/70">
        {label}
      </Text>
      <AnimatedNumber
        value={value}
        className="text-xl font-semibold text-ink dark:text-paper"
      />
    </View>
  );
}
