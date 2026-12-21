import { Text, View } from "react-native";
import { useColorScheme } from "nativewind";
import { APP_VERSION } from "../config";
import GlassCard from "./GlassCard";

function Chip({ text }: { text: string }) {
  const dark = useColorScheme().colorScheme === "dark";
  return (
    <View
      style={{
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: dark
          ? "rgba(255,255,255,0.08)"
          : "rgba(29,31,61,0.06)",
      }}
    >
      <Text className="text-xs font-semibold text-ink/70 dark:text-paper/70">
        {text}
      </Text>
    </View>
  );
}

export default function AboutCard() {
  return (
    <GlassCard delay={240}>
      <Text className="text-lg font-semibold text-ink dark:text-paper">
        About Hazri
      </Text>
      <Text className="mt-2 text-sm leading-5 text-ink/70 dark:text-paper/70">
        Hazri is a calm attendance tracker for college students. Mark each day,
        watch your percentage, and stay above your target without stress.
      </Text>
      <Text className="mt-2 text-sm leading-5 text-ink/70 dark:text-paper/70">
        No ads. No tracking. Your attendance is saved on your phone and backed
        up to your own account.
      </Text>

      <View
        style={{
          height: 1,
          marginVertical: 16,
          backgroundColor: "rgba(128,128,128,0.25)",
        }}
      />

      <Text className="text-lg font-semibold text-ink dark:text-paper">
        About the developer
      </Text>
      <Text className="mt-2 text-sm leading-5 text-ink/70 dark:text-paper/70">
        Hi, I'm Sanny Kumar Sharma, a student developer learning and building
        full-stack and AI projects. Hazri is one of them.
      </Text>

      <View style={{ flexDirection: "row", gap: 8, marginTop: 16 }}>
        <Chip text={`Version ${APP_VERSION}`} />
        <Chip text="MIT License" />
      </View>
    </GlassCard>
  );
}
