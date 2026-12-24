import { ScrollView, Text, useWindowDimensions, View } from "react-native";
import { Section } from "../lib/legal";
import BottomSheet from "./BottomSheet";
import PrimaryButton from "./PrimaryButton";

type Props = {
  open: boolean;
  title: string;
  sections: Section[];
  onClose: () => void;
};

export default function InfoSheet({ open, title, sections, onClose }: Props) {
  const { height } = useWindowDimensions();

  return (
    <BottomSheet open={open} onClose={onClose}>
      <Text className="text-2xl font-bold text-ink dark:text-paper">
        {title}
      </Text>
      <ScrollView
        style={{ maxHeight: height * 0.55, marginTop: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {sections.map((s, i) => (
          <View key={i} style={{ marginBottom: 14 }}>
            {s.heading && (
              <Text className="mb-1 text-base font-semibold text-ink dark:text-paper">
                {s.heading}
              </Text>
            )}
            <Text className="text-sm leading-5 text-ink/70 dark:text-paper/70">
              {s.text}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View style={{ marginTop: 12 }}>
        <PrimaryButton title="Close" onPress={onClose} />
      </View>
    </BottomSheet>
  );
}
