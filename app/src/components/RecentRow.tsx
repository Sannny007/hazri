import { Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { RecentItem } from "../hooks/useAttendance";
import { dayLabel } from "../lib/date";
import { STATUS_META } from "../lib/status";

type Props = { item: RecentItem; today: string; index: number };

export default function RecentRow({ item, today, index }: Props) {
  const dark = useColorScheme().colorScheme === "dark";
  const meta = item.status ? STATUS_META[item.status] : null; // null = not marked
  const muted = dark ? "rgba(242,237,227,0.45)" : "rgba(29,31,61,0.4)";
  const { title, subtitle } = dayLabel(item.date, today);

  return (
    <Animated.View
      entering={FadeInDown.delay(380 + index * 55).duration(400)} // rows appear one by one
      style={{ flexDirection: "row", alignItems: "center", paddingVertical: 8 }}
    >
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: 14,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: meta
            ? `${meta.color}26`
            : dark
              ? "rgba(255,255,255,0.08)"
              : "rgba(29,31,61,0.06)",
        }}
      >
        <Ionicons
          name={meta ? meta.icon : "remove-outline"}
          size={22}
          color={meta ? meta.color : muted}
        />
      </View>

      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text className="text-base font-semibold text-ink dark:text-paper">
          {title}
        </Text>
        <Text className="text-xs text-ink/60 dark:text-paper/60">
          {subtitle}
        </Text>
      </View>

      <Text
        style={{
          fontSize: 14,
          fontWeight: "600",
          color: meta ? meta.color : muted,
        }}
      >
        {meta ? meta.label : "Not marked"}
      </Text>
    </Animated.View>
  );
}
