import { Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Status } from "../api/attendance";
import { STATUS_META, STATUS_ORDER } from "../lib/status";
import GlassCard from "./GlassCard";
import StatusOption from "./StatusOption";

type Props = {
  status: Status | null;
  busy: boolean;
  onPick: (s: Status) => void;
};

export default function TodayCard({ status, busy, onPick }: Props) {
  return (
    <GlassCard delay={240}>
      <Text className="text-sm text-ink/60 dark:text-paper/60">Today</Text>
      <Animated.Text
        key={status ?? "none"}
        entering={FadeInDown.duration(250)}
        className="mb-4 mt-1 text-lg font-semibold text-ink dark:text-paper"
      >
        {status ? `Marked ${STATUS_META[status].label}` : "Not marked yet"}
      </Animated.Text>

      <View style={{ flexDirection: "row", gap: 10 }}>
        {STATUS_ORDER.map((s) => (
          <StatusOption
            key={s}
            status={s}
            selected={status === s}
            disabled={busy}
            onPress={() => onPick(s)}
          />
        ))}
      </View>

      <Text className="mt-3 text-xs text-ink/50 dark:text-paper/50">
        Tap again to clear
      </Text>
    </GlassCard>
  );
}
