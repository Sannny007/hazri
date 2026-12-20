import { Text, View } from "react-native";
import { RecentItem } from "../hooks/useAttendance";
import GlassCard from "./GlassCard";
import RecentRow from "./RecentRow";

type Props = { items: RecentItem[]; today: string };

// Sheet-like panel with a small handle on top, like a transactions list
export default function RecentPanel({ items, today }: Props) {
  return (
    <GlassCard delay={360}>
      <View
        style={{
          alignSelf: "center",
          width: 36,
          height: 4,
          borderRadius: 2,
          marginBottom: 14,
          backgroundColor: "rgba(128,128,128,0.35)",
        }}
      />
      <Text className="text-lg font-semibold text-ink dark:text-paper">
        Recent days
      </Text>
      <View style={{ marginTop: 6 }}>
        {items.map((item, i) => (
          <RecentRow key={item.date} item={item} today={today} index={i} />
        ))}
      </View>
    </GlassCard>
  );
}
