import { Text, View } from "react-native";

type Props = { percent: number | null };

export default function AttendanceCard({ percent }: Props) {
  return (
    <View className="rounded-3xl bg-white p-6 dark:bg-white/10">
      <Text className="text-sm text-ink/60 dark:text-paper/60">Attendance</Text>
      <Text className="mt-1 text-5xl font-bold text-brand">
        {percent === null ? "--" : percent.toFixed(1)}%
      </Text>
    </View>
  );
}