import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { ApiError } from "../api/client";
import {
  AuthResponse,
  loginRequest,
  meRequest,
  registerRequest,
  User,
  deleteAccountRequest,
} from "../api/auth";
import {
  clearToken,
  clearUser,
  loadToken,
  loadUser,
  saveToken,
  saveUser,
} from "../storage/token";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Status = "loading" | "signedOut" | "signedIn";

type AuthValue = {
  status: Status;
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const endSession = async () => {
    await clearToken();
    await clearUser();
    setToken(null);
    setUser(null);
    setStatus("signedOut");
  };

  useEffect(() => {
    (async () => {
      const saved = await loadToken();
      if (!saved) return setStatus("signedOut");

      const cached = await loadUser();
      if (cached) {
        setToken(saved);
        setUser(cached);
        setStatus("signedIn");
        try {
          const { user: fresh } = await meRequest(saved);
          setUser(fresh);
          await saveUser(fresh);
        } catch (e) {
          if (e instanceof ApiError && e.status === 401) await endSession();
        }
        return;
      }

      try {
        const { user: fresh } = await meRequest(saved);
        await saveUser(fresh);
        setToken(saved);
        setUser(fresh);
        setStatus("signedIn");
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) await clearToken();
        setStatus("signedOut");
      }
    })();
  }, []);

  const deleteAccount = async () => {
    if (!token || !user) return;
    await deleteAccountRequest(token);
    await AsyncStorage.removeItem(`hazri:${user.id}`);
    await endSession();
  };

  const startSession = async (res: AuthResponse) => {
    if (!res?.token || !res?.user) {
      throw new Error("Invalid login response from server");
    }

    await saveToken(res.token);
    await saveUser(res.user);
    setToken(res.token);
    setUser(res.user);
    setStatus("signedIn");
  };

  const login = async (email: string, password: string) =>
    startSession(await loginRequest(email, password));
  const register = async (name: string, email: string, password: string) =>
    startSession(await registerRequest(name, email, password));

  return (
    <AuthContext.Provider
      value={{ status, user, token, login, register, logout: endSession, deleteAccount }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
