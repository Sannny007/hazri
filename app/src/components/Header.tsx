import { Image, Text, View } from "react-native";

export default function Header() {
  return (
    <View className="flex-row items-center gap-3">
      <Image source={require("../../assets/icon.png")} className="h-14 w-14 rounded-2xl" />
      <View>
        <Text className="text-2xl font-bold text-ink dark:text-paper">Hazri</Text>
        <Text className="text-sm text-ink/60 dark:text-paper/60">Calm attendance tracking</Text>
      </View>
    </View>
  );
}