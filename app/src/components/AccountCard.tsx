import { useState } from "react";
import { Alert, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";
import { pickAvatar } from "../lib/photo";
import GlassCard from "./GlassCard";
import PressableScale from "./PressableScale";
import PrimaryButton from "./PrimaryButton";
import ProfilePhoto from "./ProfilePhoto";
import ServerStatus from "./ServerStatus";

export default function AccountCard() {
  const { user, avatar, changeAvatar, removeAvatar, logout, deleteAccount } =
    useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>) => {
    setError(null);
    setBusy(true);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const choosePhoto = () =>
    run(async () => {
      const image = await pickAvatar();
      if (image) await changeAvatar(image);
    });

  const confirmDelete = () =>
    Alert.alert(
      "Delete your account?",
      "Your account and every attendance mark are deleted from the server and from this phone. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => run(deleteAccount),
        },
      ],
    );

  return (
    <GlassCard delay={0}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <PressableScale
          onPress={choosePhoto}
          disabled={busy}
          accessibilityLabel="Change profile photo"
        >
          <ProfilePhoto size={64} name={user?.name ?? ""} photo={avatar} />
        </PressableScale>
        <View style={{ marginLeft: 14, flex: 1 }}>
          <Text className="text-lg font-semibold text-ink dark:text-paper">
            {user?.name}
          </Text>
          <Text className="text-sm text-ink/60 dark:text-paper/60">
            {user?.email}
          </Text>
          <View style={{ flexDirection: "row", gap: 16, marginTop: 6 }}>
            <PressableScale
              onPress={choosePhoto}
              disabled={busy}
              accessibilityLabel="Change photo"
            >
              <Text
                style={{ color: "#FF5C35", fontWeight: "600", fontSize: 13 }}
              >
                {avatar ? "Change photo" : "Add photo"}
              </Text>
            </PressableScale>
            {avatar && (
              <PressableScale
                onPress={() => run(removeAvatar)}
                disabled={busy}
                accessibilityLabel="Remove photo"
              >
                <Text
                  style={{ color: "#FF453A", fontWeight: "600", fontSize: 13 }}
                >
                  Remove
                </Text>
              </PressableScale>
            )}
          </View>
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
