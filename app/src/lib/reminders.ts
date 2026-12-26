import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { addDays } from "./date";

const CHANNEL = "reminders";
const HORIZON_DAYS = 14;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

async function ensureChannel() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: "Daily reminder",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
}

export async function askPermission(): Promise<boolean> {
  await ensureChannel();
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

export async function sendTestReminder() {
  await ensureChannel();
  await Notifications.scheduleNotificationAsync({
    content: { title: "Hazri", body: "This is a test reminder. It works!" },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      channelId: CHANNEL,
    },
  });
}

type SyncOptions = {
  enabled: boolean;
  hour: number;
  minute: number;
  today: string;
  shouldRemind: (date: string) => boolean;
};

let queue: Promise<void> = Promise.resolve();

async function run({
  enabled,
  hour,
  minute,
  today,
  shouldRemind,
}: SyncOptions) {
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!enabled) return;
  await ensureChannel();

  const now = Date.now();
  for (let i = 0; i < HORIZON_DAYS; i++) {
    const date = addDays(today, i);
    if (!shouldRemind(date)) continue;
    const [y, m, d] = date.split("-").map(Number);
    const when = new Date(y, m - 1, d, hour, minute, 0);
    if (when.getTime() <= now) continue;
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Hazri",
        body: "Were you in class today? Mark it in 5 seconds.",
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: when,
        channelId: CHANNEL,
      },
    });
  }
}

export function syncReminders(options: SyncOptions): Promise<void> {
  queue = queue
    .then(() => run(options))
    .catch((e) => console.warn("Reminder planning failed:", e));
  return queue;
}

export async function plannedCount(): Promise<number> {
  return (await Notifications.getAllScheduledNotificationsAsync()).length;
}
