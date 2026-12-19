import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text } from "react-native";
import Header from "./Header";

type Props = { title: string; subtitle: string; children: ReactNode };

// Shared frame for Login and Register: logo, title, then the form
export default function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-paper dark:bg-ink"
    >
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-6 pb-10 pt-20">
        <Header />
        <Text className="mt-10 text-3xl font-bold text-ink dark:text-paper">{title}</Text>
        <Text className="mb-6 mt-1 text-ink/60 dark:text-paper/60">{subtitle}</Text>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}