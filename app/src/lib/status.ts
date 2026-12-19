import { Ionicons } from "@expo/vector-icons";
import { Status } from "../api/attendance";


export const STATUS_META: Record<Status, { label: string; icon: keyof typeof Ionicons.glyphMap; bg: string }> = {
  present: { label: "Present", icon: "checkmark-circle", bg: "bg-green-500" },
  absent: { label: "Absent", icon: "close-circle", bg: "bg-red-500" },
  holiday: { label: "Holiday", icon: "cafe", bg: "bg-amber-500" },
};

export const STATUS_ORDER: Status[] = ["present", "absent", "holiday"];