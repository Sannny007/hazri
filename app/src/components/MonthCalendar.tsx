import { useCallback, useEffect, useRef, useState } from "react";
import { FlatList, FlatListProps, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useColorScheme } from "nativewind";
import { Status } from "../api/attendance";
import { useAttendance } from "../context/AttendanceContext";
import { isAutoHoliday } from "../lib/autoHoliday";
import { MONTH_NAMES } from "../lib/date";
import DaySheet from "./DaySheet";
import GlassCard from "./GlassCard";
import IconButton from "./IconButton";
import MonthPage from "./MonthPage";
import PressableScale from "./PressableScale";
import CalendarLegend from "./CalendarLegend"; 

type Month = { year: number; month: number };
type OnViewable = NonNullable<FlatListProps<Month>["onViewableItemsChanged"]>;

function buildMonths(centerYear: number): Month[] {
  const months: Month[] = [];
  for (let year = centerYear - 1; year <= centerYear + 1; year++) {
    for (let month = 0; month < 12; month++) months.push({ year, month });
  }
  return months;
}

const NOW = new Date();
const MONTHS = buildMonths(NOW.getFullYear());
const CURRENT_INDEX = 12 + NOW.getMonth();
const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

export default function MonthCalendar() {
  const { records, today, semesterStart, autoUntil, setStatus, ensureYear } =
    useAttendance();
  const dark = useColorScheme().colorScheme === "dark";
  const listRef = useRef<FlatList<Month>>(null);
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(CURRENT_INDEX);
  const [selected, setSelected] = useState<string | null>(null);
  const shown = MONTHS[index];
  const cellWidth = Math.floor(width / 7);

  useEffect(() => {
    ensureYear(shown.year);
  }, [shown.year, ensureYear]);

  const onViewable = useRef<OnViewable>(({ viewableItems }) => {
    const first = viewableItems[0];
    if (first?.index != null) setIndex(first.index);
  }).current;
  const viewConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;

  const goTo = (i: number) => {
    if (i < 0 || i >= MONTHS.length) return;

    listRef.current?.scrollToIndex({
      index: i,
      animated: Math.abs(i - index) <= 1,
    });
  };

  const renderItem = useCallback(
    ({ item }: { item: Month }) => (
      <MonthPage
        year={item.year}
        month={item.month}
        width={width}
        records={records}
        today={today}
        semesterStart={semesterStart}
        autoUntil={autoUntil}
        dark={dark}
        onPick={setSelected}
      />
    ),
    [width, records, today, semesterStart, autoUntil, dark],
  );

  const marked = selected ? records[selected] : undefined;
  const auto =
    selected !== null &&
    !marked &&
    isAutoHoliday(selected, semesterStart, autoUntil);
  const current: Status | undefined = marked ?? (auto ? "holiday" : undefined);

  const pick = (status: Status | null) => {
    if (!selected) return;
    const alreadyHoliday = auto && status === "holiday";
    if (!alreadyHoliday) setStatus(selected, status);
    setTimeout(() => setSelected(null), 90);
  };

  return (
    <>
      <GlassCard delay={240} padding={14}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <IconButton
            icon="chevron-back"
            label="Previous month"
            onPress={() => goTo(index - 1)}
          />
          <View style={{ alignItems: "center" }}>
            <Animated.Text
              key={index}
              entering={FadeIn.duration(250)}
              className="text-lg font-bold text-ink dark:text-paper"
            >
              {MONTH_NAMES[shown.month]} {shown.year}
            </Animated.Text>
            {index !== CURRENT_INDEX && (
              <Animated.View entering={FadeIn.duration(250)}>
                <PressableScale
                  onPress={() => goTo(CURRENT_INDEX)}
                  accessibilityLabel="Go to this month"
                  style={{
                    marginTop: 4,
                    paddingHorizontal: 12,
                    paddingVertical: 4,
                    borderRadius: 12,
                    backgroundColor: "rgba(255,92,53,0.15)",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "600",
                      color: "#FF5C35",
                    }}
                  >
                    Today
                  </Text>
                </PressableScale>
              </Animated.View>
            )}
          </View>
          <IconButton
            icon="chevron-forward"
            label="Next month"
            onPress={() => goTo(index + 1)}
          />
        </View>

        <View
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
          style={{ marginTop: 14 }}
        >
          {width > 0 && (
            <>
              <View style={{ flexDirection: "row", marginBottom: 6 }}>
                {WEEKDAYS.map((d, i) => (
                  <Text
                    key={i}
                    className="text-center text-xs font-semibold text-ink/50 dark:text-paper/50"
                    style={{ width: cellWidth }}
                  >
                    {d}
                  </Text>
                ))}
              </View>

              <FlatList
                ref={listRef}
                data={MONTHS}
                extraData={records}
                keyExtractor={(m) => `${m.year}-${m.month}`}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                initialScrollIndex={CURRENT_INDEX}
                getItemLayout={(_, i) => ({
                  length: width,
                  offset: width * i,
                  index: i,
                })}
                initialNumToRender={1}
                maxToRenderPerBatch={2}
                windowSize={3}
                onViewableItemsChanged={onViewable}
                viewabilityConfig={viewConfig}
              />
              <CalendarLegend />
            </>
          )}
        </View>
      </GlassCard>

      <DaySheet
        date={selected}
        current={current}
        auto={auto}
        onSelect={pick}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
