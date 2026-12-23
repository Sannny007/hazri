import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AboutCard from "../components/AboutCard";
import Footer from "../components/Footer";
import GlassCard from "../components/GlassCard";
import { TAB_BAR_HEIGHT } from "../components/GlassTabBar";
import PastSemestersCard from "../components/PastSemestersCard";
import PrimaryButton from "../components/PrimaryButton";
import ReminderCard from "../components/ReminderCard";
import SemesterCard from "../components/SemesterCard";
import ServerStatus from "../components/ServerStatus";
import ThemeToggle from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";

export default function SettingsScreen() {
  const { user, logout } = useAuth();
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
      <Text className="mb-5 text-3xl font-bold text-ink dark:text-paper">
        Settings
      </Text>

      <GlassCard delay={0}>
        <Text className="text-lg font-semibold text-ink dark:text-paper">
          {user?.name}
        </Text>
        <Text className="text-ink/60 dark:text-paper/60">{user?.email}</Text>
      </GlassCard>

      <View style={{ height: 16 }} />
      <SemesterCard />

      <View style={{ height: 16 }} />
      <ReminderCard />

      <View style={{ height: 16 }} />
      <GlassCard delay={160}>
        <ThemeToggle />
        <View style={{ marginTop: 16 }}>
          <ServerStatus />
        </View>
      </GlassCard>

      <View style={{ marginTop: 16 }}>
        <PastSemestersCard />
      </View>

      <View style={{ height: 16 }} />
      <AboutCard />

      <View style={{ marginTop: 24 }}>
        <PrimaryButton title="Log out" onPress={logout} />
      </View>

      <Footer />
    </ScrollView>
  );
}
