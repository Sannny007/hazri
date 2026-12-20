import { useEffect } from "react";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";

type Props = {
  color: string;
  size: number;
  top: number;
  left: number;
  opacity?: number;
  drift?: number;
  duration?: number;
};

// A soft glowing blob that slowly floats. It gives the glass cards something colorful to blur.
export default function Orb({ color, size, top, left, opacity = 0.55, drift = 24, duration = 9000 }: Props) {
  const t = useSharedValue(0);

  useEffect(() => {
    // 0 -> 1 -> 0 -> 1 ... forever, slowly
    t.value = withRepeat(withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [duration, t]);

  const floating = useAnimatedStyle(() => ({
    transform: [{ translateX: (t.value - 0.5) * 2 * drift }, { translateY: (0.5 - t.value) * 2 * drift }],
  }));

  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", top, left, width: size, height: size }, floating]}>
      <Svg width={size} height={size}>
        <Defs>
          {/* center is colored, edge fades to fully transparent: no hard circle edge */}
          <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={opacity} />
            <Stop offset="1" stopColor={color} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#glow)" />
      </Svg>
    </Animated.View>
  );
}