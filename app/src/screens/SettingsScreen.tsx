import { Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import Footer from "../components/Footer";
import IconButton from "../components/IconButton";
import PrimaryButton from "../components/PrimaryButton";
import ServerStatus from "../components/ServerStatus";
import ThemeToggle from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Settings">;

export default function SettingsScreen({ navigation }: Props) {
  const { user, logout } = useAuth();

  return (
    <View className="flex-1 bg-paper px-6 pt-16 dark:bg-ink">
      <View className="flex-row items-center gap-3">
        <IconButton icon="arrow-back" label="Go back" onPress={() => navigation.goBack()} />
        <Text className="text-2xl font-bold text-ink dark:text-paper">Settings</Text>
      </View>
      <View className="mt-8 rounded-3xl bg-white p-5 dark:bg-white/10">
        <Text className="text-lg font-semibold text-ink dark:text-paper">{user?.name}</Text>
        <Text className="text-ink/60 dark:text-paper/60">{user?.email}</Text>
      </View>

      <View className="mt-8">
        <ThemeToggle />
      </View>
      <View className="mt-6">
        <ServerStatus />
      </View>
      <View className="mt-10">
        <PrimaryButton title="Log out" onPress={logout} />
      </View>

      <Footer />
    </View>
  );
}