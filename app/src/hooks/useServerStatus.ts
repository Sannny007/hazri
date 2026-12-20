import { useEffect, useState } from "react";
import { API_URL } from "../config";

export type ServerState = "checking" | "online" | "offline";

export function useServerStatus(): ServerState {
  const [state, setState] = useState<ServerState>("checking");

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => setState(res.ok ? "online" : "offline"))
      .catch(() => setState("offline"));
  }, []);

  return state;
}
