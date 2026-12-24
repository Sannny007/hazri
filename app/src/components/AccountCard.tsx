import { useState } from "react";
import { Alert, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";
import GlassCard from "./GlassCard";
import PressableScale from "./PressableScale";
import PrimaryButton from "./PrimaryButton";
import ServerStatus from "./ServerStatus";

export default function AccountCard() {
  const { user, logout, deleteAccount } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const confirmDelete = () =>
    Alert.alert(
      "Delete your account?",
      "Your account and every attendance mark are deleted from the server and from this phone. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteAccount();
            } catch (e) {
              setError(
                e instanceof Error ? e.message : "Could not delete the account",
              );
            }
          },
        },
      ],
    );

  return (
    <GlassCard delay={0}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FF5C35",
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 22, fontWeight: "700" }}>
            {(user?.name ?? "?").charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={{ marginLeft: 14, flex: 1 }}>
          <Text className="text-lg font-semibold text-ink dark:text-paper">
            {user?.name}
          </Text>
          <Text className="text-sm text-ink/60 dark:text-paper/60">
            {user?.email}
          </Text>
        </View>
      </View>

      <View style={{ marginTop: 12 }}>
        <ServerStatus />
      </View>

      <View style={{ marginTop: 16 }}>
        <PrimaryButton title="Log out" onPress={logout} />
      </View>

      <PressableScale
        onPress={confirmDelete}
        accessibilityLabel="Delete account"
        style={{ alignItems: "center", paddingTop: 16 }}
      >
        <Text style={{ color: "#FF453A", fontWeight: "600" }}>
          Delete account
        </Text>
      </PressableScale>
      {error && (
        <Text
          style={{
            marginTop: 8,
            fontSize: 13,
            color: "#FF453A",
            textAlign: "center",
          }}
        >
          {error}
        </Text>
      )}
    </GlassCard>
  );
}
