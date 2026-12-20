import { Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { useColorScheme } from "nativewind";
import { Status } from "../api/attendance";
import { STATUS_META } from "../lib/status";
import PressableScale from "./PressableScale";

type Props = {
  date: string | null;
  status: Status | undefined;
  isToday: boolean;
  isFuture: boolean;
  width: number;
  onPress: (date: string) => void;
};

export default function DayCell({
  date,
  status,
  isToday,
  isFuture,
  width,
  onPress,
}: Props) {
  const dark = useColorScheme().colorScheme === "dark";
  const meta = status ? STATUS_META[status] : null;
  const idle = dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.45)";

  const fill = useAnimatedStyle(() => ({
    backgroundColor: withTiming(meta ? `${meta.color}33` : idle, {
      duration: 250,
    }),
  }));

  if (!date) return <View style={{ width, height: 54 }} />;
  const day = Number(date.slice(8));

  return (
    <View
      style={{
        width,
        height: 54,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <PressableScale
        onPress={() => onPress(date)}
        disabled={isFuture}
        accessibilityLabel={`Day ${day}`}
        style={{ opacity: isFuture ? 0.35 : 1 }}
      >
        <Animated.View
          style={[
            {
              width: width - 6,
              height: 46,
              borderRadius: 16,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: isToday ? 1.5 : 0,
              borderColor: "#FF5C35",
            },
            fill,
          ]}
        >
          <Text
            style={{
              fontSize: 15,
              fontWeight: isToday ? "800" : "600",
              color: dark ? "#F2EDE3" : "#1D1F3D",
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
        </Animated.View>
      </PressableScale>
    </View>
  );
}
