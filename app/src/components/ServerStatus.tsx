import { Text } from "react-native";
import { useServerStatus } from "../hooks/useServerStatus";

export default function ServerStatus() {
  const status = useServerStatus();
  return (
    <Text className="text-ink/60 dark:text-paper/60">Server: {status}</Text>
  );
}
