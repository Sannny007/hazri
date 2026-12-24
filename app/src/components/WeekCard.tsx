import { Text, View } from "react-native";
import { useAttendance } from "../context/AttendanceContext";
import { isAutoHoliday } from "../lib/autoHoliday";
import { addDays, startOfWeek } from "../lib/date";
import { statusColors } from "../lib/colors";
import { calcStats } from "../lib/stats";
import { STATUS_META } from "../lib/status";
import { streaks } from "../lib/streaks";
import AnimatedNumber from "./AnimatedNumber";
import GlassCard from "./GlassCard";

const LETTERS = ["M", "T", "W", "T", "F", "S", "S"];

export default function WeekCard() {
  const { records, semester, today, autoUntil } = useAttendance();

  const weekStart = startOfWeek(today);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const from = weekStart < semester.start ? semester.start : weekStart;
  const week = calcStats(
    records,
    { start: from, end: addDays(weekStart, 6) },
    today,
  );
  const { current, best } = streaks(records, semester.start, today);

  const statusOf = (date: string) =>
    records[date] ??
    (isAutoHoliday(date, semester.start, autoUntil) ? "holiday" : undefined);

  return (
    <GlassCard delay={150}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text className="text-sm text-ink/60 dark:text-paper/60">
          This week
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
            Streak {current} · Best {best}
          </Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 16,
        }}
      >
        {days.map((date, i) => {
          const status = statusOf(date);
          const meta = status ? STATUS_META[status] : null;
          const future = date > today;
          return (
            <View key={date} style={{ alignItems: "center", gap: 6 }}>
              <Text className="text-xs text-ink/50 dark:text-paper/50">
                {LETTERS[i]}
              </Text>
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: date === today ? 2 : 0,
                  borderColor: "#FF5C35",
                  backgroundColor:
                    meta && !future
                      ? `${meta.color}33`
                      : "rgba(128,128,128,0.12)",
                  opacity: future ? 0.4 : 1,
                }}
              >
                <View
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    backgroundColor:
                      meta && !future ? meta.color : "transparent",
                  }}
                />
              </View>
            </View>
          );
        })}
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "baseline",
          gap: 6,
          marginTop: 14,
        }}
      >
        {week.percent === null ? (
          <Text className="text-sm text-ink/60 dark:text-paper/60">
            No class days marked this week yet
          </Text>
        ) : (
          <>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                color:
                  week.percent >= 75
                    ? statusColors.present
                    : statusColors.absent,
              }}
            >
              <AnimatedNumber
                value={week.percent}
                decimals={1}
                duration={600}
              />
              %
            </Text>
            <Text className="text-sm text-ink/60 dark:text-paper/60">
              {week.present} present · {week.absent} absent this week
            </Text>
          </>
        )}
      </View>
    </GlassCard>
  );
}
