import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import PressableScale from "./PressableScale";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress: () => void;
};

export default function InfoRow({ icon, title, subtitle, onPress }: Props) {
  const dark = useColorScheme().colorScheme === "dark";
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={title}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
      }}
    >
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(255,92,53,0.14)",
        }}
      >
        <Ionicons name={icon} size={20} color="#FF5C35" />
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text className="text-base font-semibold text-ink dark:text-paper">
          {title}
        </Text>
        {subtitle && (
          <Text className="text-xs text-ink/60 dark:text-paper/60">
            {subtitle}
          </Text>
        )}
      </View>
      <Ionicons
        name="chevron-forward"
        size={18}
        color={dark ? "rgba(242,237,227,0.45)" : "rgba(29,31,61,0.4)"}
      />
    </PressableScale>
  );
}
