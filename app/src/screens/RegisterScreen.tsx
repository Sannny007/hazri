import { useState } from "react";
import { Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import AuthLayout from "../components/AuthLayout";
import PrimaryButton from "../components/PrimaryButton";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../navigation/types";
import PressableScale from "../components/PressableScale";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      await register(name, email, password);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Takes less than a minute">
      <TextField
        label="Name"
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />
      <TextField
        label="Email"
        placeholder="you@123gmail.com"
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
        title="Create account"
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
