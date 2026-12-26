import { Image, Text, View } from "react-native";

type Props = { size: number; name: string; photo: string | null };

export default function ProfilePhoto({ size, name, photo }: Props) {
  if (photo)
    return (
      <Image
        source={{ uri: photo }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    );
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FF5C35",
      }}
    >
      <Text
        style={{ color: "#FFFFFF", fontSize: size * 0.42, fontWeight: "700" }}
      >
        {(name.trim().charAt(0) || "?").toUpperCase()}
      </Text>
    </View>
  );
}
