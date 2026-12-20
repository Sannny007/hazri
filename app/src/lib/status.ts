import { Ionicons } from "@expo/vector-icons";
import { Status } from "../api/attendance";
import { statusColors } from "./colors";


export const STATUS_META: Record<Status, { label: string; icon: keyof typeof Ionicons.glyphMap; color: string }> = {
  present: { label: "Present", icon: "checkmark-circle", color: statusColors.present },
  absent: { label: "Absent", icon: "close-circle", color: statusColors.absent },
  holiday: { label: "Holiday", icon: "cafe", color: statusColors.holiday },
};

export const STATUS_ORDER: Status[] = ["present", "absent", "holiday"];