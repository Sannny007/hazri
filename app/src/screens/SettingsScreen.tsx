import { ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AboutCard from "../components/AboutCard";
import AccountCard from "../components/AccountCard";
import DeveloperCard from "../components/DeveloperCard";
import Footer from "../components/Footer";
import GlassCard from "../components/GlassCard";
import { TAB_BAR_HEIGHT } from "../components/GlassTabBar";
import PastSemestersCard from "../components/PastSemestersCard";
import ReminderCard from "../components/ReminderCard";
import SemesterCard from "../components/SemesterCard";
import ThemeToggle from "../components/ThemeToggle";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ marginTop: 24 }}>
      <Text className="mb-2 ml-1 text-xs font-semibold uppercase tracking-wider text-ink/50 dark:text-paper/50">
        {title}
      </Text>
      <View style={{ gap: 16 }}>{children}</View>
    </View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: insets.top + 12,
        paddingBottom: TAB_BAR_HEIGHT + insets.bottom + 28,
      }}
    >
      <Text className="text-3xl font-bold text-ink dark:text-paper">
        Settings
      </Text>

      <Section title="Account">
        <AccountCard />
      </Section>

      <Section title="Attendance">
        <SemesterCard />
        <PastSemestersCard />
      </Section>

      <Section title="Reminders">
        <ReminderCard />
      </Section>

      <Section title="Appearance">
        <GlassCard delay={0}>
          <ThemeToggle />
        </GlassCard>
      </Section>

      <Section title="About">
        <AboutCard />
        <DeveloperCard />
      </Section>

      <Footer />
    </ScrollView>
  );
}
