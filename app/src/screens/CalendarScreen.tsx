import { ScrollView, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import GlassCard from "../components/GlassCard";
import { TAB_BAR_HEIGHT } from "../components/GlassTabBar";

export default function CalendarScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={{
        paddingHorizontal: 24,
        paddingTop: insets.top + 12,
        paddingBottom: TAB_BAR_HEIGHT + insets.bottom + 28,
      }}
    >
      <Text className="mb-5 text-3xl font-bold text-ink dark:text-paper">
        Calendar
      </Text>
      <GlassCard>
        <Text className="text-lg font-semibold text-ink dark:text-paper">
          Coming in the next step
        </Text>
        <Text className="mt-1 text-ink/60 dark:text-paper/60">
          Full month view, tap a day to set its status.
        </Text>
      </GlassCard>
    </ScrollView>
  );
}
