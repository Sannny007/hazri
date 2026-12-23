import { Text, View } from "react-native";
import IconButton from "./IconButton";

type Props = { value: string; onMinus: () => void; onPlus: () => void };

export default function Stepper({ value, onMinus, onPlus }: Props) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <IconButton icon="remove" label="Decrease" onPress={onMinus} />
      <Text
        className="text-center text-lg font-bold text-ink dark:text-paper"
        style={{ minWidth: 56 }}
      >
        {value}
      </Text>
      <IconButton icon="add" label="Increase" onPress={onPlus} />
    </View>
  );
}
