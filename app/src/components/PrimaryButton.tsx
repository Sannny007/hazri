import { ActivityIndicator, Text } from "react-native";
import PressableScale from "./PressableScale";

type Props = { title: string; onPress: () => void; loading?: boolean };

export default function PrimaryButton({
  title,
  onPress,
  loading = false,
}: Props) {
  return (
    <PressableScale
      onPress={onPress}
      disabled={loading}
      accessibilityLabel={title}
      style={{
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
        paddingVertical: 16,
        backgroundColor: "#FF5C35",
        opacity: loading ? 0.6 : 1,
      }}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
          {title}
        </Text>
      )}
    </PressableScale>
  );
}
