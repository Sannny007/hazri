import { Text, View } from "react-native";
import { useAttendance } from "../context/AttendanceContext";
import { statusColors } from "../lib/colors";
import GlassCard from "./GlassCard";
import ProgressRing from "./ProgressRing";
import StatRow from "./StatRow";

export default function AttendanceCard() {
  const { stats, target } = useAttendance();

  return (
    <GlassCard delay={120}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text className="text-sm text-ink/60 dark:text-paper/60">
          Attendance
        </Text>
        <View
          style={{
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 12,
            backgroundColor: "rgba(255,92,53,0.15)",
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: "600", color: "#FF5C35" }}>
            Target {target}%
          </Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop: 16,
          gap: 16,
        }}
      >
        <ProgressRing percent={stats.percent} target={target} size={150} />
        <View style={{ flex: 1, gap: 14 }}>
          <StatRow
            label="Present"
            value={stats.present}
            color={statusColors.present}
          />
          <StatRow
            label="Absent"
            value={stats.absent}
            color={statusColors.absent}
          />
          <StatRow
            label="Half day"
            value={stats.halfday}
            color={statusColors.halfday}
          />
        </View>
      </View>
    </GlassCard>
  );
}
