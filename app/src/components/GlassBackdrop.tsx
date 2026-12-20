import {
  ComponentRef,
  createContext,
  ReactNode,
  RefObject,
  useRef,
} from "react";
import { StyleSheet, View } from "react-native";
import { BlurTargetView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useColorScheme } from "nativewind";
import { backdropColors } from "../lib/colors";
import Orb from "./Orb";

type TargetRef = RefObject<ComponentRef<typeof BlurTargetView> | null>;

export const BlurTargetContext = createContext<TargetRef | null>(null);

export default function GlassBackdrop({ children }: { children: ReactNode }) {
  const targetRef = useRef<ComponentRef<typeof BlurTargetView>>(null);
  const { colorScheme } = useColorScheme();
  const colors =
    colorScheme === "dark" ? backdropColors.dark : backdropColors.light;

  return (
    <View style={{ flex: 1 }}>
      <BlurTargetView ref={targetRef} style={StyleSheet.absoluteFill}>
        <LinearGradient
          colors={colors.gradient}
          style={StyleSheet.absoluteFill}
        />
        {colors.orbs.map((orb, i) => (
          <Orb key={i} {...orb} />
        ))}
      </BlurTargetView>

      <BlurTargetContext.Provider value={targetRef}>
        {children}
      </BlurTargetContext.Provider>
    </View>
  );
}
