import { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  LinearGradient,
  Stop,
} from "react-native-svg";
import { useColorScheme } from "nativewind";
import AnimatedNumber from "./AnimatedNumber";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const STROKE = 14;

type Props = { percent: number | null; target?: number; size?: number };

export default function ProgressRing({
  percent,
  target = 75,
  size = 190,
}: Props) {
  const dark = useColorScheme().colorScheme === "dark";
  const center = size / 2;
  const radius = (size - STROKE) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withTiming((percent ?? 0) / 100, {
      duration: 1100,
      easing: Easing.out(Easing.cubic),
    });
  }, [percent, progress]);
  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.value),
    strokeOpacity: progress.value > 0.002 ? 1 : 0,
  }));

  const textColor = dark ? "#F2EDE3" : "#1D1F3D";
  const angle = (target / 100) * 2 * Math.PI - Math.PI / 2;
  const innerR = radius - STROKE / 2 - 5;
  const outerR = radius + STROKE / 2 + 5;
  const tick = {
    x1: center + innerR * Math.cos(angle),
    y1: center + innerR * Math.sin(angle),
    x2: center + outerR * Math.cos(angle),
    y2: center + outerR * Math.sin(angle),
  };

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#FF9A6B" />
            <Stop offset="1" stopColor="#FF5C35" />
          </LinearGradient>
        </Defs>

        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={dark ? "rgba(255,255,255,0.10)" : "rgba(29,31,61,0.08)"}
          strokeWidth={STROKE}
          fill="none"
        />

        <G rotation="-90" origin={`${center}, ${center}`}>
          <AnimatedCircle
            cx={center}
            cy={center}
            r={radius}
            stroke="url(#ring)"
            strokeWidth={STROKE}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            animatedProps={ringProps}
          />
        </G>
        <Line
          {...tick}
          stroke={textColor}
          strokeWidth={2.5}
          strokeLinecap="round"
          opacity={0.55}
        />
      </Svg>

      <View style={{ position: "absolute", alignItems: "center" }}>
        <Text
          style={{ fontSize: size * 0.2, fontWeight: "700", color: textColor }}
        >
          {percent == null ? (
            "--"
          ) : (
            <AnimatedNumber value={percent} decimals={1} duration={900} />
          )}
          <Text style={{ fontSize: size * 0.11, color: "#FF5C35" }}>%</Text>
        </Text>
        {size >= 160 && (
          <Text className="mt-1 text-xs text-ink/60 dark:text-paper/60">
            Target {target}%
          </Text>
        )}
      </View>
    </View>
  );
}
