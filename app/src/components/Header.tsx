import { Image, Text, View } from "react-native";

type Props = { compact?: boolean };

export default function Header({ compact = false }: Props) {
  const logo = compact ? 40 : 56;
  return (
    <View className="flex-row items-center gap-3">
      <Image
        source={require("../../assets/icon.png")}
        style={{ width: logo, height: logo, borderRadius: compact ? 12 : 16 }}
      />
      <View>
        <Text
          className={`font-bold text-ink dark:text-paper ${compact ? "text-xl" : "text-2xl"}`}
        >
          Hazri
        </Text>
        {!compact && (
          <Text className="text-sm text-ink/60 dark:text-paper/60">
            Calm attendance tracking
          </Text>
        )}
      </View>
    </View>
  );
}
