import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";

type Props = { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void };

export default function IconButton({ icon, label, onPress }: Props) {
  const { colorScheme } = useColorScheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={label}
      className="h-11 w-11 items-center justify-center rounded-2xl bg-white dark:bg-white/10"
    >
      <Ionicons name={icon} size={22} color={colorScheme === "dark" ? "#F2EDE3" : "#1D1F3D"} />
    </Pressable>
  );
}