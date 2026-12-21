import * as SecureStore from "expo-secure-store";
import { User } from "../api/auth";

const TOKEN_KEY = "hazri_token";
const USER_KEY = "hazri_user";

export const saveToken = (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token);
export const loadToken = () => SecureStore.getItemAsync(TOKEN_KEY);
export const clearToken = () => SecureStore.deleteItemAsync(TOKEN_KEY);


export const saveUser = (user: User) => SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
export const clearUser = () => SecureStore.deleteItemAsync(USER_KEY);
export async function loadUser(): Promise<User | null> {
  const raw = await SecureStore.getItemAsync(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}