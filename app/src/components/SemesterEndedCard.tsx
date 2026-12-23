import { useState } from "react";
import { Alert, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useAttendance } from "../context/AttendanceContext";
import { isValidDate, todayString } from "../lib/date";
import AnimatedNumber from "./AnimatedNumber";
import GlassCard from "./GlassCard";
import PressableScale from "./PressableScale";
import PrimaryButton from "./PrimaryButton";
import TextField from "./TextField";

export default function SemesterEndedCard() {
  const {
    semester,
    semesterEnded,
    stats,
    deleteOn,
    startNewSemester,
    deleteSemesterNow,
  } = useAttendance();
  const [formOpen, setFormOpen] = useState(false);
  const [start, setStart] = useState(todayString());
  const [end, setEnd] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!semesterEnded) return null;

  const begin = () => {
    const s = start.trim();
    const e = end.trim();
    if (!isValidDate(s)) return setError("Start date: use YYYY-MM-DD");
    if (semester.end && s <= semester.end)
      return setError("The new semester must start after the old one ended");
    if (e && !isValidDate(e))
      return setError("End date: use YYYY-MM-DD, or leave it empty");
    if (e && e < s)
      return setError("The end date must come after the start date");
    startNewSemester(s, e || null);
  };

  const deleteNow = () =>
    Alert.alert(
      "Delete this semester's data?",
      "Every day you marked in this semester is removed from your phone and your account. Only a short summary stays. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const ok = await deleteSemesterNow();
            if (!ok)
              setError("Could not delete. Check your internet and try again.");
          },
        },
      ],
    );

  return (
    <Animated.View
      entering={FadeInDown.duration(500)}
      style={{ marginBottom: 16 }}
    >
      <GlassCard>
        <Text className="text-sm text-ink/60 dark:text-paper/60">
          Semester ended
        </Text>
        <View
          style={{ flexDirection: "row", alignItems: "baseline", marginTop: 4 }}
        >
          {stats.percent === null ? (
            <Text className="text-3xl font-bold text-ink dark:text-paper">
              No class days
            </Text>
          ) : (
            <Text className="text-5xl font-bold text-brand">
              <AnimatedNumber
                value={stats.percent}
                decimals={1}
                duration={900}
              />
              %
            </Text>
          )}
          <Text className="ml-2 text-base text-ink/70 dark:text-paper/70">
            final
          </Text>
        </View>
        <Text className="mt-1 text-xs text-ink/60 dark:text-paper/60">
          {stats.present} present · {stats.absent} absent · {stats.halfday} half
          day · {stats.classDays} class days
        </Text>
        <Text className="mb-4 mt-3 text-sm text-ink/70 dark:text-paper/70">
          {deleteOn
            ? `The day-by-day data will be deleted automatically on ${deleteOn}. A short summary stays.`
            : "The day-by-day data stays until you delete it."}
        </Text>

        {formOpen ? (
          <View>
            <TextField
              label="New semester starts"
              placeholder="2027-01-05"
              value={start}
              onChangeText={setStart}
              autoCapitalize="none"
            />
            <TextField
              label="Ends (optional)"
              placeholder="2027-05-30"
              value={end}
              onChangeText={setEnd}
              autoCapitalize="none"
            />
            {error && (
              <Text
                style={{ marginBottom: 12, fontSize: 13, color: "#FF453A" }}
              >
                {error}
              </Text>
            )}
            <PrimaryButton title="Start" onPress={begin} />
          </View>
        ) : (
          <PrimaryButton
            title="Start new semester"
            onPress={() => setFormOpen(true)}
          />
        )}

        <PressableScale
          onPress={deleteNow}
          accessibilityLabel="Delete this semester now"
          style={{ alignItems: "center", paddingTop: 16 }}
        >
          <Text style={{ color: "#FF453A", fontWeight: "600" }}>
            Delete this semester's data now
          </Text>
        </PressableScale>
        {!formOpen && error && (
          <Text
            style={{
              marginTop: 8,
              fontSize: 13,
              color: "#FF453A",
              textAlign: "center",
            }}
          >
            {error}
          </Text>
        )}
      </GlassCard>
    </Animated.View>
  );
}
