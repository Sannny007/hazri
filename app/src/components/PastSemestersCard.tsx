import { Text, View } from "react-native";
import { useAttendance } from "../context/AttendanceContext";
import GlassCard from "./GlassCard";

export default function PastSemestersCard() {
  const { past } = useAttendance();
  if (past.length === 0) return null;

  return (
    <GlassCard delay={0}>
      <Text className="text-lg font-semibold text-ink dark:text-paper">
        Past semesters
      </Text>
      {[...past].reverse().map((p) => (
        <View key={`${p.start}-${p.end}`} style={{ marginTop: 14 }}>
          <Text className="text-base font-semibold text-ink dark:text-paper">
            {p.start} to {p.end}
          </Text>
          <Text className="text-sm text-ink/70 dark:text-paper/70">
            {p.percent === null ? "No class days" : `${p.percent}%`} ·{" "}
            {p.classDays} class days · {p.present} present · {p.absent} absent
          </Text>
          <Text className="text-xs text-ink/50 dark:text-paper/50">
            {p.deleted
              ? "Day-by-day data deleted"
              : p.deleteOn
                ? `Day-by-day data will be deleted on ${p.deleteOn}`
                : "Day-by-day data kept"}
          </Text>
        </View>
      ))}
    </GlassCard>
  );
}
