import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { Status } from "../api/attendance";
import { STATUS_META, STATUS_ORDER } from "../lib/status";

type Props = {
  status: Status | null;
  busy: boolean;
  onPick: (s: string) => void;
};

export default function TodayCard({ status, busy, onPick }: Props) {
  const { colorScheme } = useColorScheme();
  const idleColor = colorScheme === "dark" ? "#F2EDE3" : "#1D1F3D";

  return (
    <View className="rounded-3xl bg-white p-5 dark:bg-white/10">
      <Text className="text-sm text-ink/60 dark:text-paper/60">Today</Text>
      <Text className="mb-4 mt-1 text-lg font-semibold text-ink dark:text-paper">
        {status ? `Marked ${STATUS_META[status].label}` : "Not marked yet"}
      </Text>

      <View className="flex-row gap-2">
        {STATUS_ORDER.map((s) => {
          const meta = STATUS_META[s];
          const selected = status === s;
          return (
            <Pressable
              key={s}
              disabled={busy}
              onPress={() => onPick(s)}
              accessibilityLabel={`flex-1 items-center gap-1 rounded-2xl py-3 ${selected ? meta.bg : "bg-paper dark:bg-ink"} ${busy ? "opacity-60" : ""}`}
            >
              <Ionicons
                name={meta.icon}
                size={22}
                color={selected ? "FFFFFF" : idleColor}
              />
              <Text
                className={`text-xs ${selected ? "font-semibold text-white" : "text-ink dark:text-paper"}`}
              >
                {meta.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text className="mt-3 text-xs text-ink/50 dark:text-paper/50">
        Tap again to clear
      </Text>
    </View>
  );
}
