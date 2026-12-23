import { useState } from "react";
import { Alert, Text } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { AUTO_DELETE_AFTER_DAYS } from "../config";
import { useAttendance } from "../context/AttendanceContext";
import { isValidDate } from "../lib/date";
import GlassCard from "./GlassCard";
import PrimaryButton from "./PrimaryButton";
import TextField from "./TextField";

export default function SemesterCard() {
  const { semester, target, setSemester, setTarget, today } = useAttendance();
  const [start, setStart] = useState(semester.start);
  const [end, setEnd] = useState(semester.end ?? "");
  const [targetText, setTargetText] = useState(String(target));
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(
    null,
  );

  const fail = (text: string) => setMessage({ text, ok: false });
  const apply = () => {
    setSemester(start.trim(), end.trim() || null);
    setTarget(Number(targetText));
    setMessage({ text: "Saved.", ok: true });
  };

  const save = () => {
    const s = start.trim();
    const e = end.trim();
    const t = Number(targetText);
    if (!isValidDate(s))
      return fail("Start date: use YYYY-MM-DD, for example 2026-08-03");
    if (e && !isValidDate(e))
      return fail("End date: use YYYY-MM-DD, or leave it empty");
    if (e && e < s) return fail("The end date must come after the start date");
    if (!Number.isInteger(t) || t < 1 || t > 100)
      return fail("Target must be a whole number from 1 to 100");

    if (e && e < today) {
      const what =
        AUTO_DELETE_AFTER_DAYS === null
          ? "Its days stay until you delete them yourself."
          : `Its day-by-day data is deleted automatically ${AUTO_DELETE_AFTER_DAYS} days after the end date (a short summary stays).`;
      Alert.alert(
        "This semester has already ended",
        `${what} Is this end date correct?`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Yes, save", onPress: apply },
        ],
      );
      return;
    }
    apply();
  };

  return (
    <GlassCard delay={80}>
      <Text className="text-lg font-semibold text-ink dark:text-paper">
        Semester
      </Text>
      <Text className="mb-4 mt-1 text-sm text-ink/60 dark:text-paper/60">
        Your percentage counts only the days between start and end. Sundays in
        that time are holidays automatically.
      </Text>
      <TextField
        label="Start date"
        placeholder="2026-08-03"
        value={start}
        onChangeText={setStart}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextField
        label="End date (optional)"
        placeholder="2026-12-20"
        value={end}
        onChangeText={setEnd}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextField
        label="Target attendance %"
        placeholder="75"
        value={targetText}
        onChangeText={setTargetText}
        keyboardType="number-pad"
      />
      {message && (
        <Animated.Text
          key={message.text}
          entering={FadeIn.duration(250)}
          style={{
            marginBottom: 12,
            fontSize: 13,
            color: message.ok ? "#34C759" : "#FF453A",
          }}
        >
          {message.text}
        </Animated.Text>
      )}
      <PrimaryButton title="Save" onPress={save} />
    </GlassCard>
  );
}
