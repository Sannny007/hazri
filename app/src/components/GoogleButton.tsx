import { useState } from "react";
import { ActivityIndicator, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import { getGoogleIdToken } from "../lib/google";
import PressableScale from "./PressableScale";

type Props = { onError: (message: string) => void };

export default function GoogleButton({ onError }: Props) {
  const { loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);

  const press = async () => {
    onError("");
    setLoading(true);
    try {
      const idToken = await getGoogleIdToken();
      if (idToken) await loginWithGoogle(idToken);
    } catch (e) {
      onError(e instanceof Error ? e.message : "Google sign-in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PressableScale
      onPress={press}
      disabled={loading}
      accessibilityLabel="Continue with Google"
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        paddingVertical: 15,
        borderRadius: 20,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "rgba(29,31,61,0.12)",
        opacity: loading ? 0.6 : 1,
      }}
    >
      {loading ? (
        <ActivityIndicator color="#1D1F3D" />
      ) : (
        <Ionicons name="logo-google" size={20} color="#1D1F3D" />
      )}
      <Text style={{ color: "#1D1F3D", fontSize: 16, fontWeight: "600" }}>
        Continue with Google
      </Text>
    </PressableScale>
  );
}
