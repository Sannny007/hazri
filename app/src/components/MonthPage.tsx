import { useMemo } from "react";
import { View } from "react-native";
import { Status } from "../api/attendance";
import { monthCells } from "../lib/date";
import DayCell from "./DayCell";

type Props = {
  year: number;
  month: number;
  width: number;
  records: Record<string, Status>;
  today: string;
  onPick: (date: string) => void;
};

export default function MonthPage({
  year,
  month,
  width,
  records,
  today,
  onPick,
}: Props) {
  const cells = useMemo(() => monthCells(year, month), [year, month]);
  const cellWidth = Math.floor(width / 7);

  return (
    <View style={{ width, flexDirection: "row", flexWrap: "wrap" }}>
      {cells.map((date, i) => (
        <DayCell
          key={i}
          date={date}
          status={date ? records[date] : undefined}
          isToday={date === today}
          isFuture={date !== null && date > today}
          width={cellWidth}
          onPress={onPick}
        />
      ))}
    </View>
  );
}
