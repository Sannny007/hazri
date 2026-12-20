import { Text, View } from 'react-native';

type Props = { label: string; value: number | undefined };

export default function StatCount({ label, value }: Props) {
  return (
    <View className='items-center'>
      <Text className='text-2xl font-semibold text-ink dark:text-paper'>{value ?? '_'}</Text>
      <Text className='text-xs text-ink/60 dark:text-paper/60'>{label}</Text>
    </View>
  );
}