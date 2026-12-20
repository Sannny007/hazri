import { ScrollView, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import AttendanceCard from "../components/AttendanceCard";
import Avatar from "../components/Avatar";
import Footer from "../components/Footer";
import { TAB_BAR_HEIGHT } from "../components/GlassTabBar";
import Header from "../components/Header";
import RecentPanel from "../components/RecentPanel";
import TodayCard from "../components/TodayCard";
import { useAuth } from "../context/AuthContext";
import { useAttendance } from "../hooks/useAttendance";
import { greeting } from "../lib/greeting";
import { TabParamList } from "../navigation/types";

type Props = BottomTabScreenProps<TabParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { stats, todayStatus, recent, today, error, busy, toggle } =
    useAttendance();
  const insets = useSafeAreaInsets(); // keeps content below the status bar / camera cutout
  const firstName = user?.name.split(" ")[0] ?? "";

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        flexGrow: 1, // lets the footer sit at the bottom on tall screens
        paddingHorizontal: 24,
        paddingTop: insets.top + 12,
        paddingBottom: TAB_BAR_HEIGHT + insets.bottom + 28, // room for the floating tab bar
      }}
    >
      <Animated.View
        entering={FadeInDown.duration(500)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Header compact />
        <Avatar
          name={user?.name ?? ""}
          onPress={() => navigation.navigate("Settings")}
        />
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(60).duration(500)}
        style={{ marginTop: 28, marginBottom: 20 }}
      >
        <Text className="text-sm text-ink/60 dark:text-paper/60">
          Your attendance overview
        </Text>
        <Text className="mt-1 text-3xl font-bold text-ink dark:text-paper">
          {greeting()}, {firstName}
        </Text>
      </Animated.View>

      <AttendanceCard stats={stats} />
      <View style={{ height: 16 }} />
      <TodayCard status={todayStatus} busy={busy} onPick={toggle} />
      <View style={{ height: 16 }} />
      <RecentPanel items={recent} today={today} />

      {error && <Text className="mt-4 text-red-500">{error}</Text>}

      <Footer />
    </ScrollView>
  );
}
