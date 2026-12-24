import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import { Status } from "../api/attendance";
import { STATUS_META } from "../lib/status";

type Props = {
  date: string | null;
  status: Status | undefined;
  isToday: boolean;
  isFuture: boolean;
  width: number;
  dark: boolean;
  onPress: (date: string) => void;
};

function DayCell({
  date,
  status,
  isToday,
  isFuture,
  width,
  dark,
  onPress,
}: Props) {
  if (!date) return <View style={{ width, height: 54 }} />;

  const meta = status ? STATUS_META[status] : null;
  const day = Number(date.slice(8));
  const ink = dark ? "242,237,227" : "29,31,61";
  const numberColor = isToday
    ? "#FFFFFF"
    : `rgba(${ink},${isFuture ? 0.28 : 0.92})`;

  return (
    <View
      style={{
        width,
        height: 54,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Pressable
        onPress={() => onPress(date)}
        disabled={isFuture}
        accessibilityLabel={`Day ${day}`}
        style={({ pressed }) => ({
          width: 38,
          height: 38,
          borderRadius: 19,
          alignItems: "center",
          justifyContent: "center",
          transform: [{ scale: pressed ? 0.88 : 1 }],
          backgroundColor: isToday
            ? "#FF5C35"
            : pressed
              ? `rgba(${ink},0.1)`
              : "transparent",
        })}
      >
        <Text
          style={{
            fontSize: 15,
            fontWeight: isToday ? "800" : "600",
            color: numberColor,
          }}
        >
          {day}
        </Text>
      </Pressable>
      <View
        style={{
          width: 6,
          height: 6,
          borderRadius: 3,
          marginTop: 3,
          backgroundColor: meta && !isFuture ? meta.color : "transparent",
        }}
      />
    </View>
  );
}

export default memo(DayCell);
