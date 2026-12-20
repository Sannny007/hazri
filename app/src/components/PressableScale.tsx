import { ReactNode } from "react";
import { Pressable, StyleProp, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = {
  children: ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function PressableScale({
  children,
  onPress,
  accessibilityLabel,
  disabled,
  style,
}: Props) {
  const scale = useSharedValue(1);
  const pressed = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      onPressIn={() =>
        (scale.value = withSpring(0.93, { damping: 15, stiffness: 300 }))
      }
      onPressOut={() =>
        (scale.value = withSpring(1, { damping: 10, stiffness: 220 }))
      }
      style={[style, pressed]}
    >
      {children}
    </AnimatedPressable>
  );
}
