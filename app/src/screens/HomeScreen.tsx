import { View } from "react-native";
import Header from "../components/Header";
import AttendanceCard from "../components/AttendanceCard";
import ThemeToggle from "../components/ThemeToggle";
import ServerStatus from "../components/ServerStatus";
import Footer from "../components/Footer";


export default function HomeScreen() {
  return (
    <View className="flex-1 bg-paper px-6 pt-16 dark:bg-ink">
      <Header />
      <View className="mt-8">
        <AttendanceCard percent={null} />
      </View>
      <View className="mt-8">
        <ThemeToggle />
      </View>
      <View className="mt-6">
        <ServerStatus />
      </View>
      <Footer />
    </View>
  );
}