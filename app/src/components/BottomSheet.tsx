import { ReactNode, useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useColorScheme } from "nativewind";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = { open: boolean; onClose: () => void; children: ReactNode };

export default function BottomSheet({ open, onClose, children }: Props) {
  const dark = useColorScheme().colorScheme === "dark";
  const insets = useSafeAreaInsets();
  const [mounted, setMounted] = useState(false);
  const progress = useSharedValue(0);

  useEffect(() => {
    if (open) {
      setMounted(true);
      progress.value = withTiming(1, {
        duration: 200,
        easing: Easing.out(Easing.cubic),
      });
      return;
    }
    progress.value = withTiming(0, {
      duration: 150,
      easing: Easing.in(Easing.cubic),
    });
    const timer = setTimeout(() => setMounted(false), 160);
    return () => clearTimeout(timer);
  }, [open, progress]);

  const backdrop = useAnimatedStyle(() => ({ opacity: progress.value }));
  const sheet = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.value) * 360 }],
  }));

  return (
    <Modal
      visible={mounted}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      hardwareAccelerated
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: "rgba(0,0,0,0.4)" },
            backdrop,
          ]}
        >
          <Pressable
            style={{ flex: 1 }}
            onPress={onClose}
            accessibilityLabel="Close"
          />
        </Animated.View>

        <Animated.View
          style={[
            {
              borderTopLeftRadius: 32,
              borderTopRightRadius: 32,
              paddingHorizontal: 20,
              paddingTop: 12,
              paddingBottom: insets.bottom + 20,
              backgroundColor: dark
                ? "rgba(24,28,54,0.98)"
                : "rgba(250,250,252,0.98)",
              borderWidth: 1,
              borderColor: dark
                ? "rgba(255,255,255,0.12)"
                : "rgba(255,255,255,0.9)",
            },
            sheet,
          ]}
        >
          <View
            style={{
              alignSelf: "center",
              width: 40,
              height: 4,
              borderRadius: 2,
              backgroundColor: "rgba(128,128,128,0.4)",
              marginBottom: 16,
            }}
          />
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}
