import { useState } from "react";
import { Image, Linking, Text, View } from "react-native";
import { APP_VERSION, REPO_URL } from "../config";
import {
  HOW_SECTIONS,
  LICENSE_SECTIONS,
  PRIVACY_SECTIONS,
  Section,
} from "../lib/legal";
import GlassCard from "./GlassCard";
import InfoRow from "./InfoRow";
import InfoSheet from "./InfoSheet";

type Key = "how" | "privacy" | "license";
const SHEETS: Record<Key, { title: string; sections: Section[] }> = {
  how: { title: "How Hazri works", sections: HOW_SECTIONS },
  privacy: { title: "Privacy", sections: PRIVACY_SECTIONS },
  license: { title: "MIT License", sections: LICENSE_SECTIONS },
};

export default function AboutCard() {
  const [key, setKey] = useState<Key>("how");
  const [open, setOpen] = useState(false);
  const show = (k: Key) => {
    setKey(k);
    setOpen(true);
  };

  return (
    <>
      <GlassCard delay={0}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image
            source={require("../../assets/icon.png")}
            style={{ width: 64, height: 64, borderRadius: 18 }}
          />
          <View style={{ marginLeft: 14, flex: 1 }}>
            <Text className="text-xl font-bold text-ink dark:text-paper">
              Hazri
            </Text>
            <Text className="text-sm text-ink/60 dark:text-paper/60">
              Calm attendance tracking
            </Text>
            <Text className="mt-0.5 text-xs text-ink/50 dark:text-paper/50">
              Version {APP_VERSION}
            </Text>
          </View>
        </View>

        <Text className="mt-4 text-sm leading-5 text-ink/70 dark:text-paper/70">
          Mark each day, watch your percentage and plan your leaves, without
          stress. No ads and no tracking.
        </Text>

        <View
          style={{
            height: 1,
            marginVertical: 12,
            backgroundColor: "rgba(128,128,128,0.25)",
          }}
        />

        <InfoRow
          icon="help-circle-outline"
          title="How Hazri works"
          subtitle="Percentage, half days, planner"
          onPress={() => show("how")}
        />
        <InfoRow
          icon="shield-checkmark-outline"
          title="Privacy"
          subtitle="What is stored, and where"
          onPress={() => show("privacy")}
        />
        <InfoRow
          icon="document-text-outline"
          title="MIT License"
          subtitle="Free and open source"
          onPress={() => show("license")}
        />
        <InfoRow
          icon="logo-github"
          title="Source code"
          subtitle="github.com/Sannny007/hazri"
          onPress={() => Linking.openURL(REPO_URL)}
        />
        <InfoRow
          icon="bug-outline"
          title="Report a problem"
          subtitle="Open an issue on GitHub"
          onPress={() => Linking.openURL(`${REPO_URL}/issues`)}
        />
      </GlassCard>

      <InfoSheet
        open={open}
        title={SHEETS[key].title}
        sections={SHEETS[key].sections}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
