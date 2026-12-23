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
  const idle = dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.45)";
  const numberColor = isToday ? "#FF5C35" : dark ? "#F2EDE3" : "#1D1F3D";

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
          width: width - 6,
          height: 46,
          borderRadius: 16,
          alignItems: "center",
          justifyContent: "center",
          opacity: isFuture ? 0.28 : 1,
          transform: [{ scale: pressed ? 0.9 : 1 }],
          backgroundColor: isFuture
            ? "transparent"
            : meta
              ? `${meta.color}33`
              : idle,
          borderWidth: isToday ? 2 : 0,
          borderColor: "#FF5C35",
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
        <View
          style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            marginTop: 3,
            backgroundColor: meta ? meta.color : "transparent",
          }}
        />
      </Pressable>
    </View>
  );
}

export default memo(DayCell);
