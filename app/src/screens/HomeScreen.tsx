import { Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import AttendanceCard from "../components/AttendanceCard";
import Footer from "../components/Footer";
import Header from "../components/Header";
import IconButton from "../components/IconButton";
import TodayCard from "../components/TodayCard";
import { useAuth } from "../context/AuthContext";
import { useAttendance } from "../hooks/useAttendance";
import { RootStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { stats, todayStatus, error, busy, toggle } = useAttendance(); // all data logic lives in the hook

  return (
    <View className="flex-1 bg-paper px-6 pt-16 dark:bg-ink">
      <View className="flex-row items-center justify-between">
        <Header />
        <IconButton icon="settings-outline" label="Open settings" onPress={() => navigation.navigate("Settings")} />
      </View>

      <Text className="mt-8 text-lg text-ink dark:text-paper">Hi, {user?.name}</Text>

      <View className="mt-4">
        <AttendanceCard stats={stats} />
      </View>
      <View className="mt-4">
        <TodayCard status={todayStatus} busy={busy} onPick={toggle} />
      </View>

      {error && <Text className="mt-4 text-red-500">{error}</Text>}

      <Footer />
    </View>
  );
}