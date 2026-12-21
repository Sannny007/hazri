import { useState } from "react";
import { Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import AuthLayout from "../components/AuthLayout";
import PrimaryButton from "../components/PrimaryButton";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../navigation/types";
import PressableScale from "../components/PressableScale";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to continue">
      <TextField
        label="Email"
        placeholder="you123@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextField
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error && <Text className="mb-4 text-red-500">{error}</Text>}
      <PrimaryButton title="Log in" onPress={submit} loading={loading} />
      <PressableScale
        onPress={() => navigation.navigate("Register")}
        accessibilityLabel="Create account"
        style={{ marginTop: 24 }}
      >
        <Text className="text-center text-ink/60 dark:text-paper/60">
          New here?{" "}
          <Text className="font-semibold text-brand">Create account</Text>
        </Text>
      </PressableScale>
    </AuthLayout>
  );
}
