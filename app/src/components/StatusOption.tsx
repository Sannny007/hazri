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
  disabled: boolean;
  onPress: () => void;
};

export default function StatusOption({
  status,
  selected,
  disabled,
  onPress,
}: Props) {
  const meta = STATUS_META[status];
  const dark = useColorScheme().colorScheme === "dark";
  const idleBg = dark ? "rgba(255,255,255,0.08)" : "rgba(29,31,61,0.06)";
  const contentColor = selected ? "#FFFFFF" : dark ? "#F2EDE3" : "#1D1F3D";

  const fill = useAnimatedStyle(() => ({
    backgroundColor: withTiming(selected ? meta.color : idleBg, {
      duration: 260,
    }),
  }));

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={`Mark ${meta.label}`}
      style={{ flex: 1, opacity: disabled ? 0.7 : 1 }}
    >
      <Animated.View
        style={[
          {
            alignItems: "center",
            gap: 6,
            paddingVertical: 16,
            borderRadius: 22,
          },
          fill,
        ]}
      >
        <Ionicons name={meta.icon} size={26} color={contentColor} />
        <Text style={{ fontSize: 12, fontWeight: "600", color: contentColor }}>
          {meta.label}
        </Text>
      </Animated.View>
    </PressableScale>
  );
}
