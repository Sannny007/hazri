import { useEffect, useState } from "react";
import { Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import AuthLayout from "../components/AuthLayout";
import PressableScale from "../components/PressableScale";
import PrimaryButton from "../components/PrimaryButton";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Verify">;

export default function VerifyEmailScreen({ route, navigation }: Props) {
  const { email } = route.params;
  const { verifyEmail, resendCode } = useAuth();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [wait, setWait] = useState(60);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const submit = async () => {
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      await verifyEmail(email, code.trim());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setError(null);
    try {
      await resendCode(email);
      setWait(60);
      setInfo("A new code is on its way.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
  };

  return (
    <AuthLayout
      title="Check your email"
      subtitle={`We sent a 6 digit code to ${email}. If it is not in your inbox, check Spam.`}
    >
      <TextField
        label="Code"
        placeholder="123456"
        value={code}
        onChangeText={(t) => setCode(t.replace(/\D/g, ""))}
        keyboardType="number-pad"
        maxLength={6}
        autoFocus
        style={{ fontSize: 28, letterSpacing: 10, textAlign: "center" }}
      />
      {error && <Text className="mb-4 text-red-500">{error}</Text>}
      {info && <Text className="mb-4 text-green-600">{info}</Text>}
      <PrimaryButton title="Verify" onPress={submit} loading={loading} />

      <PressableScale
        onPress={resend}
        disabled={wait > 0}
        accessibilityLabel="Resend code"
        style={{
          alignItems: "center",
          paddingTop: 16,
          opacity: wait > 0 ? 0.5 : 1,
        }}
      >
        <Text className="font-semibold text-brand">
          {wait > 0 ? `Resend code in ${wait}s` : "Resend code"}
        </Text>
      </PressableScale>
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
