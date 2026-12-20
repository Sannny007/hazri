import { Ionicons } from "@expo/vector-icons";
import { Status } from "../api/attendance";
import { statusColors } from "./colors";

export const STATUS_META: Record<
  Status,
  { label: string; icon: keyof typeof Ionicons.glyphMap; color: string }
> = {
  present: {
    label: "Present",
    icon: "checkmark-circle",
    color: statusColors.present,
  },
  absent: { label: "Absent", icon: "close-circle", color: statusColors.absent },
  halfday: { label: "Half day", icon: "contrast", color: statusColors.halfday },
  holiday: { label: "Holiday", icon: "cafe", color: statusColors.holiday },
  leave: { label: "Leave", icon: "medkit", color: statusColors.leave },
};

export const STATUS_ORDER: Status[] = [
  "present",
  "absent",
  "halfday",
  "holiday",
  "leave",
];
