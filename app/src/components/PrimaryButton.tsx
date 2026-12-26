import { ActivityIndicator, Text, View } from "react-native";
import { useSlowHint } from "../hooks/useSlowHint";
import PressableScale from "./PressableScale";

type Props = { title: string; onPress: () => void; loading?: boolean };

export default function PrimaryButton({
  title,
  onPress,
  loading = false,
}: Props) {
  const slow = useSlowHint(loading);

  return (
    <View>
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
      {slow && (
        <Text className="mt-3 text-center text-xs text-ink/60 dark:text-paper/60">
          The free server is waking up. This can take up to a minute.
        </Text>
      )}
    </View>
  );
}
