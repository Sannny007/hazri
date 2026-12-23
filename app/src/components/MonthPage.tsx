import { memo, useMemo } from "react";
import { View } from "react-native";
import { Status } from "../api/attendance";
import { isAutoHoliday } from "../lib/autoHoliday";
import { monthCells } from "../lib/date";
import DayCell from "./DayCell";

type Props = {
  year: number;
  month: number;
  width: number;
  records: Record<string, Status>;
  today: string;
  semesterStart: string;
  autoUntil: string;
  dark: boolean;
  onPick: (date: string) => void;
};

function MonthPage({
  year,
  month,
  width,
  records,
  today,
  semesterStart,
  autoUntil,
  dark,
  onPick,
}: Props) {
  const cells = useMemo(() => monthCells(year, month), [year, month]);
  const cellWidth = Math.floor(width / 7);

  return (
    <View style={{ width, flexDirection: "row", flexWrap: "wrap" }}>
      {cells.map((date, i) => {
        const marked = date ? records[date] : undefined;
        const auto =
          date !== null &&
          !marked &&
          i % 7 === 6 &&
          isAutoHoliday(date, semesterStart, autoUntil);
        return (
          <DayCell
            key={i}
            date={date}
            status={marked ?? (auto ? "holiday" : undefined)}
            isToday={date === today}
            isFuture={date !== null && date > today}
            width={cellWidth}
            dark={dark}
            onPress={onPick}
          />
        );
      })}
    </View>
  );
}

export default memo(MonthPage);
