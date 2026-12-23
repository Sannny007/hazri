import { useEffect } from "react";
import { useAttendance } from "../context/AttendanceContext";
import { parseDate } from "../lib/date";
import { syncReminders } from "../lib/reminders";


export default function ReminderSync() {
  const { reminder, records, semester, today } = useAttendance();

  useEffect(() => {
    syncReminders({
      enabled: reminder.enabled,
      hour: reminder.hour,
      minute: reminder.minute,
      today,
      shouldRemind: (date) => {
        if (records[date]) return false;
        if (parseDate(date).getDay() === 0) return false;
        if (date < semester.start) return false;
        if (semester.end && date > semester.end) return false;
        return true;
      },
    });
  }, [reminder.enabled, reminder.hour, reminder.minute, records, semester.start, semester.end, today]);

  return null;
}