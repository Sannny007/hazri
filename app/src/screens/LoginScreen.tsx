import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import AuthLayout from "../components/AuthLayout";
import GoogleButton from "../components/GoogleButton";
import PressableScale from "../components/PressableScale";
import PrimaryButton from "../components/PrimaryButton";
import TextField from "../components/TextField";
import { useAuth } from "../context/AuthContext";
import { RootStackParamList } from "../navigation/types";
import { ApiError, wakeServer } from '../api/client'

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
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
      await login(email, password);
    } catch (e) {
      if (e instanceof ApiError && e.status === 403) {
        navigation.navigate("Verify", { email: email.trim().toLowerCase() });
      } else {
        setError(e instanceof Error ? e.message : "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to continue">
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
        placeholder="Your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error && <Text className="mb-4 text-red-500">{error}</Text>}
      <PrimaryButton title="Log in" onPress={submit} loading={loading} />

      <PressableScale
        onPress={() => navigation.navigate("Forgot")}
        accessibilityLabel="Forgot password"
        style={{ alignItems: "center", paddingTop: 16 }}
      >
        <Text className="font-semibold text-brand">Forgot password?</Text>
      </PressableScale>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          marginVertical: 20,
        }}
      >
        <View
          style={{
            flex: 1,
            height: 1,
            backgroundColor: "rgba(128,128,128,0.3)",
          }}
        />
        <Text className="text-xs text-ink/50 dark:text-paper/50">or</Text>
        <View
          style={{
            flex: 1,
            height: 1,
            backgroundColor: "rgba(128,128,128,0.3)",
          }}
        />
      </View>
      <GoogleButton onError={setError} />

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
