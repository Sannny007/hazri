import { GOOGLE_WEB_CLIENT_ID } from "../config";

export async function getGoogleIdToken(): Promise<string | null> {
  let GoogleSignin;
  try {
    ({ GoogleSignin } =
      await import("@react-native-google-signin/google-signin"));
  } catch {
    throw new Error(
      "Google sign-in works only in the installed Hazri app, not in Expo Go.",
    );
  }

  GoogleSignin.configure({ webClientId: GOOGLE_WEB_CLIENT_ID });
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();
  if (response.type !== "success") return null;
  return response.data.idToken;
}
