import { ScrollView, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import AttendanceCard from "../components/AttendanceCard";
import Avatar from "../components/Avatar";
import Footer from "../components/Footer";
import { TAB_BAR_HEIGHT } from "../components/GlassTabBar";
import Header from "../components/Header";
import MonthCalendar from "../components/MonthCalendar";
import PlannerCard from "../components/PlannerCard";
import SemesterEndedCard from "../components/SemesterEndedCard";
import SummaryCard from "../components/SummaryCard";
import UpdateBanner from "../components/UpdateBanner";
import { useAttendance } from "../context/AttendanceContext";
import { useAuth } from "../context/AuthContext";
import { greeting } from "../lib/greeting";
import { TabParamList } from "../navigation/types";
import WeekCard from "../components/WeekCard";

type Props = BottomTabScreenProps<TabParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { pendingCount } = useAttendance();
  const insets = useSafeAreaInsets();
  const firstName = user?.name.split(" ")[0] ?? "";

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: insets.top + 12,
        paddingBottom: TAB_BAR_HEIGHT + insets.bottom + 28,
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
        {pendingCount > 0 && (
          <Text className="mt-1 text-xs text-ink/50 dark:text-paper/50">
            Saved on this phone · {pendingCount} waiting to sync
          </Text>
        )}
      </Animated.View>

      <UpdateBanner />
      <SemesterEndedCard />
      <AttendanceCard />
      <View style={{ height: 16 }} />
      <WeekCard />
      <View style={{ height: 16 }} />
      <View style={{ height: 16 }} />
      <PlannerCard />
      <View style={{ height: 16 }} />
      <MonthCalendar />
      <View style={{ height: 16 }} />
      <SummaryCard />

      <Footer />
    </ScrollView>
  );
}
