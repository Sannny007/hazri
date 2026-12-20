import { Text } from "react-native";
import PressableScale from "./PressableScale";

type Props = { name: string; onPress: () => void };

export default function Avatar({ name, onPress }: Props) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel="Open settings"
      style={{
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FF5C35",
      }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "700" }}>
          {initial}
        </Text>
      </PressableScale>
  );
}