import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import * as api from "../api/auth";
import { AuthResponse, User } from "../api/auth";
import { ApiError } from "../api/client";
import {
  clearToken,
  clearUser,
  loadToken,
  loadUser,
  saveToken,
  saveUser,
} from "../storage/token";

type Status = "loading" | "signedOut" | "signedIn";

type AuthValue = {
  status: Status;
  user: User | null;
  avatar: string | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  verifyEmail: (email: string, code: string) => Promise<void>;
  resendCode: (email: string) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (
    email: string,
    code: string,
    password: string,
  ) => Promise<void>;
  loginWithGoogle: (idToken: string) => Promise<void>;
  changeAvatar: (image: string) => Promise<void>;
  removeAvatar: () => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

const avatarKey = (id: string) => `hazri:avatar:${id}`;
const withoutAvatar = (u: User): User => ({ ...u, avatar: null });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [user, setUser] = useState<User | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const rememberAvatar = async (
    id: string,
    photo: string | null | undefined,
  ) => {
    setAvatar(photo ?? null);
    if (photo) await AsyncStorage.setItem(avatarKey(id), photo);
    else await AsyncStorage.removeItem(avatarKey(id));
  };

  const applyFresh = async (fresh: User) => {
    setUser(withoutAvatar(fresh));
    await saveUser(withoutAvatar(fresh));
    await rememberAvatar(fresh.id, fresh.avatar);
  };

  const endSession = async () => {
    await clearToken();
    await clearUser();
    setToken(null);
    setUser(null);
    setAvatar(null);
    setStatus("signedOut");
  };

  useEffect(() => {
    (async () => {
      const saved = await loadToken();
      if (!saved) return setStatus("signedOut");

      const cached = await loadUser();
      if (cached) {
        // Open the app AT ONCE with the saved account, even with no internet. Check the token quietly.
        setToken(saved);
        setUser(cached);
        setAvatar(await AsyncStorage.getItem(avatarKey(cached.id)));
        setStatus("signedIn");
        try {
          const { user: fresh } = await api.meRequest(saved);
          await applyFresh(fresh);
        } catch (e) {
          if (e instanceof ApiError && e.status === 401) await endSession();
          // any other error = no internet or the server is waking up: stay signed in
        }
        return;
      }

      try {
        const { user: fresh } = await api.meRequest(saved);
        await applyFresh(fresh);
        setToken(saved);
        setStatus("signedIn");
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) await clearToken();
        setStatus("signedOut");
      }
    })();
  }, []);

  const startSession = async (res: AuthResponse) => {
    await saveToken(res.token);
    await applyFresh(res.user);
    setToken(res.token);
    setStatus("signedIn");
  };

  const value: AuthValue = {
    status,
    user,
    avatar,
    token,
    login: async (email, password) =>
      startSession(await api.loginRequest(email, password)),
    register: async (name, email, password) => {
      await api.registerRequest(name, email, password);
    },
    verifyEmail: async (email, code) =>
      startSession(await api.verifyEmailRequest(email, code)),
    resendCode: async (email) => {
      await api.resendCodeRequest(email);
    },
    forgotPassword: async (email) => {
      await api.forgotPasswordRequest(email);
    },
    resetPassword: async (email, code, password) =>
      startSession(await api.resetPasswordRequest(email, code, password)),
    loginWithGoogle: async (idToken) =>
      startSession(await api.googleRequest(idToken)),
    changeAvatar: async (image) => {
      if (!token || !user) return;
      await api.updateAvatarRequest(token, image);
      await rememberAvatar(user.id, image);
    },
    removeAvatar: async () => {
      if (!token || !user) return;
      await api.removeAvatarRequest(token);
      await rememberAvatar(user.id, null);
    },
    logout: endSession,
    deleteAccount: async () => {
      if (!token || !user) return;
      await api.deleteAccountRequest(token);
      await AsyncStorage.multiRemove([`hazri:${user.id}`, avatarKey(user.id)]);
      await endSession();
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
