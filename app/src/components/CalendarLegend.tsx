import { Text, View } from "react-native";
import { STATUS_META, STATUS_ORDER } from "../lib/status";


export default function CalendarLegend() {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", columnGap: 14, rowGap: 6, marginTop: 10 }}>
      {STATUS_ORDER.map((s) => (
        <View key={s} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: STATUS_META[s].color }} />
          <Text className="text-xs text-ink/60 dark:text-paper/60">{STATUS_META[s].label}</Text>
        </View>
      ))}
    </View>
  );
}