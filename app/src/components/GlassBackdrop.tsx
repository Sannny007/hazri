import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useColorScheme } from "nativewind";
import { backdropColors } from "../lib/colors";
import Orb from "./Orb";

export default function GlassBackdrop({ children }: { children: ReactNode }) {
  const { colorScheme } = useColorScheme();
  const colors =
    colorScheme === "dark" ? backdropColors.dark : backdropColors.light;

  return (
    <View style={{ flex: 1 }}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <LinearGradient
          colors={colors.gradient}
          style={StyleSheet.absoluteFill}
        />
        {colors.orbs.map((orb, i) => (
          <Orb key={i} {...orb} />
        ))}
      </View>
      {children}
    </View>
  );
}
