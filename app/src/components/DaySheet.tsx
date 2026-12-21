import { useEffect, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  ZoomIn,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Status } from "../api/attendance";
import { longDayLabel } from "../lib/date";
import { STATUS_META, STATUS_ORDER } from "../lib/status";
import DayOption from "./DayOption";
import PressableScale from "./PressableScale";

type Props = {
  date: string | null;
  current: Status | undefined;
  auto: boolean;
  onSelect: (status: Status | null) => void;
  onClose: () => void;
};

export default function DaySheet({ date, current, auto, onSelect, onClose }: Props) {
  const dark = useColorScheme().colorScheme === "dark";
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [visible, setVisible] = useState(false);
  const lastDate = useRef<string | null>(null);
  const progress = useSharedValue(0);

  if (date) lastDate.current = date;

  useEffect(() => {
    if (date) {
      setVisible(true);
      progress.value = withSpring(1, { damping: 20, stiffness: 170 });
      return;
    }
    progress.value = withTiming(0, { duration: 220 });
    const timer = setTimeout(() => setVisible(false), 240);
    return () => clearTimeout(timer);
  }, [date, progress]);

  const backdrop = useAnimatedStyle(() => ({ opacity: progress.value }));
  const sheet = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.value) * 460 }],
  }));

  const gap = 10;
  const tile = Math.floor((width - 40 - gap * 2) / 3);
  const muted = dark ? "rgba(242,237,227,0.6)" : "rgba(29,31,61,0.55)";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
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
                ? "rgba(24,28,54,0.97)"
                : "rgba(250,250,252,0.97)",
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
          <Text
            style={{
              fontSize: 22,
              fontWeight: "700",
              color: dark ? "#F2EDE3" : "#1D1F3D",
            }}
          >
            {lastDate.current ? longDayLabel(lastDate.current) : ""}
          </Text>
          <Text
            style={{
              marginTop: 2,
              marginBottom: 16,
              fontSize: 13,
              color: muted,
            }}
          >
            {current
              ? `Marked ${STATUS_META[current].label}`
              : "Not marked yet. Choose a status."}
          </Text>

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap }}>
            {STATUS_ORDER.map((s, i) => (
              <Animated.View
                key={s}
                entering={ZoomIn.delay(140 + i * 60)
                  .springify()
                  .damping(14)}
              >
                <DayOption
                  status={s}
                  selected={current === s}
                  size={tile}
                  onPress={() => onSelect(s)}
                />
              </Animated.View>
            ))}
            {current && (
              <Animated.View
                entering={ZoomIn.delay(140 + 5 * 60)
                  .springify()
                  .damping(14)}
              >
                <PressableScale
                  onPress={() => onSelect(null)}
                  accessibilityLabel="Clear mark"
                >
                  <View
                    style={{
                      width: tile,
                      height: 92,
                      borderRadius: 24,
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      borderWidth: 1.5,
                      borderStyle: "dashed",
                      borderColor: muted,
                    }}
                  >
                    <Ionicons
                      name="backspace-outline"
                      size={28}
                      color={muted}
                    />
                    <Text
                      style={{ fontSize: 13, fontWeight: "600", color: muted }}
                    >
                      Clear
                    </Text>
                  </View>
                </PressableScale>
              </Animated.View>
            )}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
