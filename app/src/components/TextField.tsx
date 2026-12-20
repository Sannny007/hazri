import { Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & { label: string };

export default function TextField({ label, ...inputProps }: Props) {
  return (
    <View className="mb-4">
      <Text className="mb-1 text-sm text-ink/60 dark:text-paper/60">
        {label}
      </Text>
      <TextInput
        placeholder="#9A9AA8"
        className="rounded-2xl bg-white px-4 py-3 text-base text-ink dark:bg-white/10 dark:text-paper"
        {...inputProps}
      />
    </View>
  );
}
