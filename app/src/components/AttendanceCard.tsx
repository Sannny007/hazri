import { Text, View } from "react-native";
import { Stats } from "../api/attendance";
import { TARGET_PERCENT } from "../config";
import { statusColors } from "../lib/colors";
import GlassCard from "./GlassCard";
import ProgressRing from "./ProgressRing";
import StatRow from "./StatRow";

type Props = { stats: Stats | null }; // null = still loading

export default function AttendanceCard({ stats }: Props) {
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
            Target {TARGET_PERCENT}%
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
        <ProgressRing
          percent={stats?.percent ?? null}
          target={TARGET_PERCENT}
          size={150}
        />
        <View style={{ flex: 1, gap: 14 }}>
          <StatRow
            label="Present"
            value={stats?.present}
            color={statusColors.present}
          />
          <StatRow
            label="Absent"
            value={stats?.absent}
            color={statusColors.absent}
          />
          <StatRow
            label="Holidays"
            value={stats?.holiday}
            color={statusColors.holiday}
          />
        </View>
      </View>
    </GlassCard>
  );
}
