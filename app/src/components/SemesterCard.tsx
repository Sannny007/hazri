import { useState } from "react";
import { Text } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useAttendance } from "../context/AttendanceContext";
import { isValidDate } from "../lib/date";
import GlassCard from "./GlassCard";
import PrimaryButton from "./PrimaryButton";
import TextField from "./TextField";

export default function SemesterCard() {
  const { semesterStart, setSemesterStart, today } = useAttendance();
  const [value, setValue] = useState(semesterStart);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(
    null,
  );

  const save = () => {
    const date = value.trim();
    if (!isValidDate(date)) {
      setMessage({
        text: "Use the format YYYY-MM-DD, for example 2026-08-03",
        ok: false,
      });
      return;
    }
    if (date > today) {
      setMessage({ text: "The start date cannot be in the future", ok: false });
      return;
    }
    setSemesterStart(date);
    setMessage({
      text: "Saved. Sundays since this date are now holidays.",
      ok: true,
    });
  };

  return (
    <GlassCard delay={80}>
      <Text className="text-lg font-semibold text-ink dark:text-paper">
        Semester start
      </Text>
      <Text className="mb-4 mt-1 text-sm text-ink/60 dark:text-paper/60">
        Sundays from this date up to today are marked as holidays automatically.
      </Text>
      <TextField
        label="Start date"
        placeholder="2026-08-03"
        value={value}
        onChangeText={setValue}
        autoCapitalize="none"
        autoCorrect={false}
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
      <PrimaryButton title="Save date" onPress={save} />
    </GlassCard>
  );
}
