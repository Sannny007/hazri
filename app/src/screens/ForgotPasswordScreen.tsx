import { useState } from "react";
import { Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import AuthLayout from "../components/AuthLayout";
import PressableScale from "../components/PressableScale";
import PrimaryButton from "../components/PrimaryButton";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Forgot">;

export default function ForgotPasswordScreen({ navigation }: Props) {
  const { forgotPassword, resetPassword } = useAuth();
  const [step, setStep] = useState<"email" | "reset">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const run = async (action: () => Promise<void>) => {
    setError(null);
    setLoading(true);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const sendCode = () =>
    run(async () => {
      await forgotPassword(email.trim().toLowerCase());
      setStep("reset");
    });

  const reset = () =>
    run(() => resetPassword(email.trim().toLowerCase(), code.trim(), password));

  return (
    <AuthLayout
      title="Reset password"
      subtitle={
        step === "email"
          ? "We will email you a code"
          : `Enter the code we sent to ${email.trim()} and a new password`
      }
    >
      {step === "email" ? (
        <>
          <TextField
            label="Email"
            placeholder="you123@gmail.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {error && <Text className="mb-4 text-red-500">{error}</Text>}
          <PrimaryButton
            title="Send code"
            onPress={sendCode}
            loading={loading}
          />
        </>
      ) : (
        <>
          <TextField
            label="Code"
            placeholder="123456"
            value={code}
            onChangeText={(t) => setCode(t.replace(/\D/g, ""))}
            keyboardType="number-pad"
            maxLength={6}
            style={{ fontSize: 24, letterSpacing: 8, textAlign: "center" }}
          />
          <TextField
            label="New password"
            placeholder="At least 8 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          {error && <Text className="mb-4 text-red-500">{error}</Text>}
          <PrimaryButton
            title="Reset password"
            onPress={reset}
            loading={loading}
          />
        </>
      )}
      <PressableScale
        onPress={() => navigation.navigate("Login")}
        accessibilityLabel="Back to login"
        style={{ alignItems: "center", paddingTop: 16 }}
      >
        <Text className="text-ink/60 dark:text-paper/60">Back to login</Text>
      </PressableScale>
    </AuthLayout>
  );
}
