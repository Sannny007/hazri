import { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useColorScheme } from "nativewind";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurTargetContext } from "./GlassBackdrop";
import PressableScale from "./PressableScale";

export const TAB_BAR_HEIGHT = 68; // screens add this as bottom padding so nothing hides behind the bar

// [filled icon when active, outline icon when idle]
const ICONS = {
  Home: ["home", "home-outline"],
  Calendar: ["calendar", "calendar-outline"],
  Settings: ["settings", "settings-outline"],
} as const;

export default function GlassTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const target = useContext(BlurTargetContext);
  const dark = useColorScheme().colorScheme === "dark";

  const [rowWidth, setRowWidth] = useState(0);
  const tabWidth = rowWidth / state.routes.length;
  const x = useSharedValue(0);

  // The highlight pill springs to the active tab
  useEffect(() => {
    x.value = withSpring(state.index * tabWidth, {
      damping: 18,
      stiffness: 190,
    });
  }, [state.index, tabWidth, x]);
  const slide = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));

  const activeColor = dark ? "#FFFFFF" : "#1D1F3D";
  const idleColor = dark ? "rgba(255,255,255,0.55)" : "rgba(29,31,61,0.5)";

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        left: 20,
        right: 20,
        bottom: insets.bottom + 12,
      }}
    >
      <View
        style={{
          height: TAB_BAR_HEIGHT,
          borderRadius: 34,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: dark
            ? "rgba(255,255,255,0.14)"
            : "rgba(255,255,255,0.9)",
        }}
      >
        <BlurView
          blurTarget={target ?? undefined}
          blurMethod="dimezisBlurView"
          intensity={60}
          tint={dark ? "dark" : "light"}
          style={StyleSheet.absoluteFill}
        />
        <View
          onLayout={(e) => setRowWidth(e.nativeEvent.layout.width)}
          style={{
            flex: 1,
            backgroundColor: dark
              ? "rgba(255,255,255,0.08)"
              : "rgba(255,255,255,0.72)",
          }}
        >
         
          <Animated.View
            style={[
              {
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 0,
                width: tabWidth,
                padding: 6,
              },
              slide,
            ]}
          >
            <View
              style={{
                flex: 1,
                borderRadius: 28,
                backgroundColor: dark
                  ? "rgba(255,255,255,0.14)"
                  : "rgba(255,255,255,0.95)",
              }}
            />
          </Animated.View>

          <View style={{ flex: 1, flexDirection: "row" }}>
            {state.routes.map((route, index) => {
              const focused = state.index === index;
              const [on, off] = ICONS[route.name as keyof typeof ICONS];

              const press = () => {
                const event = navigation.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!focused && !event.defaultPrevented)
                  navigation.navigate(route.name, route.params);
              };

              return (
                <PressableScale
                  key={route.key}
                  onPress={press}
                  accessibilityLabel={route.name}
                  style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                  }}
                >
                  <Ionicons
                    name={focused ? on : off}
                    size={22}
                    color={focused ? activeColor : idleColor}
                  />
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: focused ? "700" : "500",
                      color: focused ? activeColor : idleColor,
                    }}
                  >
                    {route.name}
                  </Text>
                </PressableScale>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}
