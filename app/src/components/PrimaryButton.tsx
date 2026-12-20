import { ActivityIndicator, Pressable, Text } from "react-native";

type Props = { title: string; onPress: () => void; loading?: boolean };

export default function PrimaryButton({
  title,
  onPress,
  loading = false,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      className={`items-center rounded-2xl bg-brand py-4 ${loading ? "opacity-60" : ""}`}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text className="text-base font-semibold text-white">{title}</Text>
      )}
    </Pressable>
  );
}
