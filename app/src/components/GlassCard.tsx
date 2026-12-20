import { ReactNode, useContext } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { BlurView } from "expo-blur";
import { useColorScheme } from "nativewind";
import { BlurTargetContext } from "./GlassBackdrop";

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
  const target = useContext(BlurTargetContext);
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
      <BlurView
        blurTarget={target ?? undefined}
        blurMethod="dimezisBlurView"
        intensity={45}
        tint={dark ? "dark" : "light"}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={{
          padding,
          backgroundColor: dark
            ? "rgba(255,255,255,0.06)"
            : "rgba(255,255,255,0.58)",
        }}
      >
        {children}
      </View>
    </Animated.View>
  );
}
