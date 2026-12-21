import { StyleProp, Text, TextStyle } from "react-native";
import { useCountUp } from "../hooks/useCountUp";

type Props = {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
  style?: StyleProp<TextStyle>;
};

export default function AnimatedNumber({
  value,
  decimals = 0,
  duration = 700,
  className,
  style,
}: Props) {
  const shown = useCountUp(value, duration, decimals);
  return (
    <Text className={className} style={style}>
      {shown.toFixed(decimals)}
    </Text>
  );
}
