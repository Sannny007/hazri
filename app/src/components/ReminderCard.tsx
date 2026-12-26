import { useState } from "react";
import { Switch, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useAttendance } from "../context/AttendanceContext";
import {
  askPermission,
  plannedCount,
  sendTestReminder,
} from "../lib/reminders";
import GlassCard from "./GlassCard";
import PrimaryButton from "./PrimaryButton";
import Stepper from "./Stepper";

const hour12 = (h: number) =>
  `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? "AM" : "PM"}`;

export default function ReminderCard() {
  const { reminder, setReminder } = useAttendance();
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(
    null,
  );

  const showError = (e: unknown) =>
    setMessage({
      text: `Error: ${e instanceof Error ? e.message : String(e)}`,
      ok: false,
    });

  const toggle = async (on: boolean) => {
    try {
      if (on && !(await askPermission())) {
        setMessage({
          text: "Notifications are blocked. Allow them in your phone's Settings, under Apps, Hazri.",
          ok: false,
        });
        return;
      }
      setMessage(null);
      setReminder({ ...reminder, enabled: on });
    } catch (e) {
      showError(e);
    }
  };

  const test = async () => {
    try {
      if (!(await askPermission())) {
        setMessage({
          text: "Notifications are blocked. Allow them in your phone's Settings.",
          ok: false,
        });
        return;
      }
      await sendTestReminder();
      const waiting = await plannedCount();
      setMessage({
        text: `Test sent. It arrives in about 5 seconds. ${waiting} reminders are waiting on this phone.`,
        ok: true,
      });
    } catch (e) {
      showError(e);
    }
  };

  return (
    <GlassCard delay={120}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text className="text-lg font-semibold text-ink dark:text-paper">
            Daily reminder
          </Text>
          <Text className="mt-1 text-sm text-ink/60 dark:text-paper/60">
            Not on Sundays, and not once the day is marked.
          </Text>
        </View>
        <Switch
          value={reminder.enabled}
          onValueChange={toggle}
          trackColor={{ false: "rgba(128,128,128,0.35)", true: "#FF5C35" }}
          thumbColor="#FFFFFF"
        />
      </View>

      {reminder.enabled && (
        <Animated.View
          entering={FadeIn.duration(300)}
          style={{ marginTop: 16, gap: 12 }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text className="text-sm text-ink/70 dark:text-paper/70">Hour</Text>
            <Stepper
              value={hour12(reminder.hour)}
              onMinus={() =>
                setReminder({ ...reminder, hour: (reminder.hour + 23) % 24 })
              }
              onPlus={() =>
                setReminder({ ...reminder, hour: (reminder.hour + 1) % 24 })
              }
            />
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text className="text-sm text-ink/70 dark:text-paper/70">
              Minute
            </Text>
            <Stepper
              value={String(reminder.minute).padStart(2, "0")}
              onMinus={() =>
                setReminder({
                  ...reminder,
                  minute: (reminder.minute + 55) % 60,
                })
              }
              onPlus={() =>
                setReminder({ ...reminder, minute: (reminder.minute + 5) % 60 })
              }
            />
          </View>
          <Text className="text-xs text-ink/50 dark:text-paper/50">
            Some phones delay reminders to save battery. If it comes late, set
            Hazri to "Don't optimize" in battery settings.
          </Text>
        </Animated.View>
      )}

      {message && (
        <Animated.Text
          key={message.text}
          entering={FadeIn.duration(250)}
          style={{
            marginTop: 12,
            fontSize: 13,
            color: message.ok ? "#34C759" : "#FF453A",
          }}
        >
          {message.text}
        </Animated.Text>
      )}

      <View style={{ marginTop: 16 }}>
        <PrimaryButton title="Send a test reminder" onPress={test} />
      </View>
    </GlassCard>
  );
}
