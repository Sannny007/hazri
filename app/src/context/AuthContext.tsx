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
} from "../api/auth";
import { clearToken, loadToken, saveToken } from "../storage/token";

type Status = "loading" | "signOut" | "signedIn";

type AuthValue = {
  status: Status;
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const saved = await loadToken();
      if (!saved) return setStatus("signOut");
      try {
        const { user } = await meRequest(saved);
        setToken(saved);
        setUser(user);
        setStatus("signedIn");
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) await clearToken();
        setStatus("signOut");
      }
    })();
  }, []);

  const startSession = async (res: AuthResponse) => {
    await saveToken(res.token);
    setToken(res.token);
    setUser(res.user);
    setStatus("signedIn");
  };

  const login = async (email: string, password: string) =>
    startSession(await loginRequest(email, password));
  const register = async (name: string, email: string, password: string) =>
    startSession(await registerRequest(name, email, password));

  const logout = async () => {
    await clearToken();
    setToken(null);
    setUser(null);
    setStatus("signOut");
  };

  return (
    <AuthContext.Provider
      value={{ status, user, token, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvide>");
  return ctx;
}
