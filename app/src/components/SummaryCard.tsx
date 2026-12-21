import { Text, View } from "react-native";
import { useAttendance } from "../context/AttendanceContext";
import { statusColors } from "../lib/colors";
import AnimatedNumber from "./AnimatedNumber";
import CountTile from "./CountTile";
import GlassCard from "./GlassCard";

export default function SummaryCard() {
  const { stats } = useAttendance();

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
        <AnimatedNumber
          value={stats.classDays}
          duration={800}
          className="text-5xl font-bold text-brand"
        />
        <Text className="text-base text-ink/70 dark:text-paper/70">
          class days held
        </Text>
      </View>

      <Text className="mt-1 text-xs text-ink/50 dark:text-paper/50">
        {stats.present} present + {stats.absent} absent + {stats.halfday} half
        day
      </Text>
      <Text className="mb-4 text-xs text-ink/50 dark:text-paper/50">
        Holidays and leave are not counted.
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
