import { Text, View } from "react-native";
import { Stats } from "../api/attendance";
import StatCount from "./StatCount";

type Props = { stats: Stats | null };

export default function AttendanceCard({ stats }: Props) {
  const percent = stats?.percent;

  return (
    <View className="rounded-3xl bg-white p-6 dark:bg-white/10">
      <Text className="text-sm text-ink/60 dark:text-paper/60">Attendance</Text>
      <Text className="mt-1 text-5xl font-bold text-brand">
        {percent == null ? "--" : percent.toFixed(1)}%
      </Text>
      <View className="mt-5 flex-row justify-between">
        <StatCount label="Present" value={stats?.present} />
        <StatCount label="Absent" value={stats?.absent} />
        <StatCount label="Holidays" value={stats?.holiday} />
      </View>
    </View>
  );
}
