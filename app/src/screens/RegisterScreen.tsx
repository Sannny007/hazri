import { useEffect, useState } from "react";
import { Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import AuthLayout from "../components/AuthLayout";
import PressableScale from "../components/PressableScale";
import PrimaryButton from "../components/PrimaryButton";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../navigation/types";
import { ApiError, wakeServer } from "../api/client"; // LoginScreen mein ApiError pehle se imported hai, bas wakeServer jodo

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    wakeServer();
  }, []);

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      await register(name, email, password);
      navigation.navigate("Verify", { email: email.trim().toLowerCase() });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="We will email you a code to confirm it is you"
    >
      <TextField
        label="Name"
        placeholder="Riya Kapoor"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />
      <TextField
        label="Email"
        placeholder="riya.kapoor@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextField
        label="Password"
        placeholder="At least 8 characters"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error && <Text className="mb-4 text-red-500">{error}</Text>}
      <PrimaryButton
        title="Send me a code"
        onPress={submit}
        loading={loading}
      />
      <PressableScale
        onPress={() => navigation.navigate("Login")}
        accessibilityLabel="Log in"
        style={{ marginTop: 24 }}
      >
        <Text className="text-center text-ink/60 dark:text-paper/60">
          Already have an account?{" "}
          <Text className="font-semibold text-brand">Log in</Text>
        </Text>
      </PressableScale>
    </AuthLayout>
  );
}
