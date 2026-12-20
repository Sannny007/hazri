import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import PressableScale from "./PressableScale";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
};

export default function IconButton({ icon, label, onPress }: Props) {
  const dark = useColorScheme().colorScheme === "dark";
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={label}
      style={{
        width: 44,
        height: 44,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: dark
          ? "rgba(255,255,255,0.10)"
          : "rgba(255,255,255,0.65)",
        borderWidth: 1,
        borderColor: dark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.85)",
      }}
    >
      <Ionicons name={icon} size={22} color={dark ? "#F2EDE3" : "#1D1F3D"} />
    </PressableScale>
  );
}
