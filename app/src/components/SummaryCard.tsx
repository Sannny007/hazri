import { Text, View } from "react-native";
import { useAttendance } from "../context/AttendanceContext";
import { useCountUp } from "../hooks/useCountUp";
import { statusColors } from "../lib/colors";
import CountTile from "./CountTile";
import GlassCard from "./GlassCard";

export default function SummaryCard() {
  const { stats } = useAttendance();
  const classDays = Math.round(useCountUp(stats.classDays, 800));

  return (
    <GlassCard delay={360}>
      <Text className="text-sm text-ink/60 dark:text-paper/60">
        Overall summary
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "baseline",
          gap: 8,
          marginTop: 6,
        }}
      >
        <Text className="text-5xl font-bold text-brand">{classDays}</Text>
        <Text className="text-base text-ink/70 dark:text-paper/70">
          class days held
        </Text>
      </View>
      <Text className="mb-4 mt-1 text-xs text-ink/50 dark:text-paper/50">
        Present + absent + half day. Holidays and leave are not counted.
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          rowGap: 12,
        }}
      >
        <CountTile label="Days marked" value={stats.marked} />
        <CountTile
          label="Present"
          value={stats.present}
          color={statusColors.present}
        />
        <CountTile
          label="Absent"
          value={stats.absent}
          color={statusColors.absent}
        />
        <CountTile
          label="Half day"
          value={stats.halfday}
          color={statusColors.halfday}
        />
        <CountTile
          label="Holiday"
          value={stats.holiday}
          color={statusColors.holiday}
        />
        <CountTile
          label="Leave"
          value={stats.leave}
          color={statusColors.leave}
        />
      </View>
    </GlassCard>
  );
}
