import { ReactNode } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { useColorScheme } from "nativewind";

const SHEEN_DARK = [
  "rgba(255,255,255,0.13)",
  "rgba(255,255,255,0.04)",
] as const;
const SHEEN_LIGHT = [
  "rgba(255,255,255,0.82)",
  "rgba(255,255,255,0.5)",
] as const;

type Props = {
  children: ReactNode;
  delay?: number;
  padding?: number;
  style?: StyleProp<ViewStyle>;
};

export default function GlassCard({
  children,
  delay = 0,
  padding = 20,
  style,
}: Props) {
  const dark = useColorScheme().colorScheme === "dark";

  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(600)}
      style={[
        {
          borderRadius: 28,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: dark
            ? "rgba(255,255,255,0.14)"
            : "rgba(255,255,255,0.9)",
        },
        style,
      ]}
    >
      <LinearGradient
        colors={dark ? SHEEN_DARK : SHEEN_LIGHT}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={{ padding }}>{children}</View>
    </Animated.View>
  );
}
