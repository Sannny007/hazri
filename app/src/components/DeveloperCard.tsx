import { Linking, Text, View } from "react-native";
import GlassCard from "./GlassCard";
import PressableScale from "./PressableScale";

export default function DeveloperCard() {
  return (
    <GlassCard delay={60}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FF5C35",
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 22, fontWeight: "700" }}>
            S
          </Text>
        </View>
        <View style={{ marginLeft: 14, flex: 1 }}>
          <Text className="text-lg font-bold text-ink dark:text-paper">
            Sanny Kumar Sharma
          </Text>
          <Text className="text-sm text-ink/60 dark:text-paper/60">
            Student developer
          </Text>
        </View>
      </View>
      <Text className="mt-3 text-sm leading-5 text-ink/70 dark:text-paper/70">
        Hazri is built with React Native, Expo, Node.js and MongoDB. Built with
        coffee and curiosity.
      </Text>
      <PressableScale
        onPress={() => Linking.openURL("https://github.com/Sannny007")}
        accessibilityLabel="Open GitHub profile"
        style={{
          marginTop: 14,
          alignSelf: "flex-start",
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 14,
          backgroundColor: "rgba(255,92,53,0.14)",
        }}
      >
        <Text style={{ color: "#FF5C35", fontWeight: "600" }}>
          View GitHub profile
        </Text>
      </PressableScale>
    </GlassCard>
  );
}
