import { Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { Status } from "../api/attendance";
import { STATUS_META } from "../lib/status";
import PressableScale from "./PressableScale";

type Props = {
  status: Status;
  selected: boolean;
  size: number;
  onPress: () => void;
};

export default function DayOption({ status, selected, size, onPress }: Props) {
  const meta = STATUS_META[status];
  const dark = useColorScheme().colorScheme === "dark";
  const idleBg = dark ? "rgba(255,255,255,0.08)" : "rgba(29,31,61,0.06)";

  const fill = useAnimatedStyle(() => ({
    backgroundColor: withTiming(selected ? meta.color : idleBg, {
      duration: 260,
    }),
  }));

  return (
    <PressableScale onPress={onPress} accessibilityLabel={`Mark ${meta.label}`}>
      <Animated.View
        style={[
          {
            width: size,
            height: 92,
            borderRadius: 24,
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          },
          fill,
        ]}
      >
        <Ionicons
          name={meta.icon}
          size={28}
          color={selected ? "#FFFFFF" : meta.color}
        />
        <Text
          style={{
            fontSize: 13,
            fontWeight: "600",
            color: selected ? "#FFFFFF" : dark ? "#F2EDE3" : "#1D1F3D",
          }}
        >
          {meta.label}
        </Text>
      </Animated.View>
    </PressableScale>
  );
}
