import { useAuth } from "../context/AuthContext";
import PressableScale from "./PressableScale";
import ProfilePhoto from "./ProfilePhoto";

type Props = { name: string; onPress: () => void };

export default function Avatar({ name, onPress }: Props) {
  const { avatar } = useAuth();
  return (
    <PressableScale onPress={onPress} accessibilityLabel="Open settings">
      <ProfilePhoto size={44} name={name} photo={avatar} />
    </PressableScale>
  );
}
