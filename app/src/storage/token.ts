import * as SecureStore from "expo-secure-store";

const KEY = "hazri_token";

export const saveToken = (token: string) =>
  SecureStore.setItemAsync(KEY, token);
export const loadToken = () => SecureStore.getItem(KEY);
export const clearToken = () => SecureStore.deleteItemAsync(KEY);
