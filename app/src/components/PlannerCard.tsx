import { useState } from "react";
import { Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { useColorScheme } from "nativewind";
import { useAttendance } from "../context/AttendanceContext";
import {
  daysToRecover,
  projectToEnd,
  remainingClassDays,
  safeBunks,
  whatIf,
} from "../lib/planner";
import AnimatedNumber from "./AnimatedNumber";
import GlassCard from "./GlassCard";
import PressableScale from "./PressableScale";
import Stepper from "./Stepper";

type Mode = "skip" | "attend";

function Segment({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const dark = useColorScheme().colorScheme === "dark";
  const fill = useAnimatedStyle(() => ({
    backgroundColor: withTiming(
      selected
        ? "#FF5C35"
        : dark
          ? "rgba(255,255,255,0.08)"
          : "rgba(29,31,61,0.06)",
      {
        duration: 250,
      },
    ),
  }));
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={label}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={[
          { alignItems: "center", paddingVertical: 10, borderRadius: 14 },
          fill,
        ]}
      >
        <Text
          style={{
            fontWeight: "600",
            color: selected ? "#FFFFFF" : dark ? "#F2EDE3" : "#1D1F3D",
          }}
        >
          {label}
        </Text>
      </Animated.View>
    </PressableScale>
  );
}

export default function PlannerCard() {
  const { stats, target, semester, semesterEnded, today } = useAttendance();
  const [mode, setMode] = useState<Mode>("skip");
  const [days, setDays] = useState(1);

  const attended = stats.present + stats.halfday * 0.5;
  const n = stats.classDays;
  const onTrack = stats.percent !== null && stats.percent >= target;
  const recover = daysToRecover(attended, n, target);
  const remaining =
    semester.end && !semesterEnded
      ? remainingClassDays(today, semester.end)
      : 0;
  const projection =
    remaining > 0 ? projectToEnd(attended, n, target, remaining) : null;

  const result = whatIf(attended, n, mode, days);
  const delta =
    result !== null && stats.percent !== null
      ? Math.round((result - stats.percent) * 10) / 10
      : null;
  const resultColor =
    result !== null && result >= target ? "#34C759" : "#FF453A";

  return (
    <GlassCard delay={180}>
      <Text className="text-sm text-ink/60 dark:text-paper/60">Planner</Text>

      {n === 0 ? (
        <Text className="mt-2 text-base text-ink/70 dark:text-paper/70">
          Mark a few class days and your plan will appear here.
        </Text>
      ) : onTrack ? (
        <View style={{ marginTop: 6 }}>
          <View
            style={{ flexDirection: "row", alignItems: "baseline", gap: 8 }}
          >
            <AnimatedNumber
              value={safeBunks(attended, n, target)}
              className="text-5xl font-bold text-brand"
            />
            <Text className="text-base text-ink/70 dark:text-paper/70">
              class days you can skip
            </Text>
          </View>
          <Text className="text-xs text-ink/50 dark:text-paper/50">
            and still stay at or above {target}%
          </Text>
        </View>
      ) : (
        <View style={{ marginTop: 6 }}>
          <View
            style={{ flexDirection: "row", alignItems: "baseline", gap: 8 }}
          >
            <Text className="text-5xl font-bold text-brand">
              {Number.isFinite(recover) ? (
                <AnimatedNumber value={recover} />
              ) : (
                "-"
              )}
            </Text>
            <Text className="flex-1 text-base text-ink/70 dark:text-paper/70">
              class days in a row to attend
            </Text>
          </View>
          <Text className="text-xs text-ink/50 dark:text-paper/50">
            to get back to {target}%
          </Text>
        </View>
      )}

      {projection && (
        <Text className="mt-3 text-sm text-ink/70 dark:text-paper/70">
          {projection.canSkip === null
            ? `${remaining} class days are left (Mon-Sat). Even if you attend all of them you finish at ${projection.maxPercent}%, below ${target}%.`
            : `${remaining} class days are left (Mon-Sat). You can skip up to ${projection.canSkip} of them and still finish at ${target}%.`}
        </Text>
      )}

      <View
        style={{
          height: 1,
          marginVertical: 16,
          backgroundColor: "rgba(128,128,128,0.25)",
        }}
      />

      <Text className="mb-3 text-sm font-semibold text-ink dark:text-paper">
        What if...
      </Text>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <Segment
          label="I skip"
          selected={mode === "skip"}
          onPress={() => setMode("skip")}
        />
        <Segment
          label="I attend"
          selected={mode === "attend"}
          onPress={() => setMode("attend")}
        />
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 14,
        }}
      >
        <Stepper
          value={`${days} day${days > 1 ? "s" : ""}`}
          onMinus={() => setDays((d) => Math.max(1, d - 1))}
          onPlus={() => setDays((d) => Math.min(30, d + 1))}
        />
        <View style={{ alignItems: "flex-end" }}>
          {result === null ? (
            <Text className="text-base text-ink/60 dark:text-paper/60">--</Text>
          ) : (
            <>
              <Text
                style={{ fontSize: 26, fontWeight: "700", color: resultColor }}
              >
                <AnimatedNumber value={result} decimals={1} duration={400} />%
              </Text>
              {delta !== null && (
                <Text className="text-xs text-ink/60 dark:text-paper/60">
                  {delta > 0 ? "+" : ""}
                  {delta} from now
                </Text>
              )}
            </>
          )}
        </View>
      </View>
    </GlassCard>
  );
}
