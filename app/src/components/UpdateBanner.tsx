import { Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import * as Updates from "expo-updates";
import PressableScale from "./PressableScale";

export default function UpdateBanner() {
  const { isUpdatePending } = Updates.useUpdates();
  if (!isUpdatePending) return null;

  return (
    <Animated.View
      entering={FadeInDown.duration(400)}
      style={{ marginBottom: 16 }}
    >
      <PressableScale
        onPress={() => Updates.reloadAsync()}
        accessibilityLabel="Restart to update"
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          padding: 14,
          borderRadius: 20,
          backgroundColor: "#FF5C35",
        }}
      >
        <Ionicons name="sparkles" size={20} color="#FFFFFF" />
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#FFFFFF", fontWeight: "700" }}>
            New update ready
          </Text>
          <Text style={{ color: "#FFFFFF", fontSize: 12 }}>
            Tap to restart and get it
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
      </PressableScale>
    </Animated.View>
  );
}
