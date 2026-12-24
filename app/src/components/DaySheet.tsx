import { useRef } from "react";
import { Text, useWindowDimensions, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { Status } from "../api/attendance";
import { longDayLabel } from "../lib/date";
import { STATUS_META, STATUS_ORDER } from "../lib/status";
import BottomSheet from "./BottomSheet";
import DayOption from "./DayOption";
import PressableScale from "./PressableScale";

type Props = {
  date: string | null;
  current: Status | undefined;
  auto: boolean;
  onSelect: (status: Status | null) => void;
  onClose: () => void;
};

export default function DaySheet({
  date,
  current,
  auto,
  onSelect,
  onClose,
}: Props) {
  const dark = useColorScheme().colorScheme === "dark";
  const { width } = useWindowDimensions();
  const lastDate = useRef<string | null>(null);
  if (date) lastDate.current = date;

  const gap = 10;
  const tile = Math.floor((width - 40 - gap * 2) / 3);
  const muted = dark ? "rgba(242,237,227,0.6)" : "rgba(29,31,61,0.55)";

  return (
    <BottomSheet open={date !== null} onClose={onClose}>
      <Text
        style={{
          fontSize: 22,
          fontWeight: "700",
          color: dark ? "#F2EDE3" : "#1D1F3D",
        }}
      >
        {lastDate.current ? longDayLabel(lastDate.current) : ""}
      </Text>
      <Text
        style={{ marginTop: 2, marginBottom: 16, fontSize: 13, color: muted }}
      >
        {auto
          ? "Automatic holiday (Sunday). Pick a status to override it."
          : current
            ? `Marked ${STATUS_META[current].label}`
            : "Not marked yet. Choose a status."}
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap }}>
        {STATUS_ORDER.map((s) => (
          <DayOption
            key={s}
            status={s}
            selected={current === s}
            size={tile}
            onPress={() => onSelect(s)}
          />
        ))}

        {current && !auto && (
          <PressableScale
            onPress={() => onSelect(null)}
            accessibilityLabel="Clear mark"
          >
            <View
              style={{
                width: tile,
                height: 92,
                borderRadius: 24,
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                borderWidth: 1.5,
                borderStyle: "dashed",
                borderColor: muted,
              }}
            >
              <Ionicons name="backspace-outline" size={28} color={muted} />
              <Text style={{ fontSize: 13, fontWeight: "600", color: muted }}>
                Clear
              </Text>
            </View>
          </PressableScale>
        )}
      </View>
    </BottomSheet>
  );
}
