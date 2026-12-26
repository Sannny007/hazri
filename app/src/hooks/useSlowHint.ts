import { useEffect, useState } from "react";

export function useSlowHint(active: boolean, afterMS: 6000): boolean {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!active) {
      setSlow(false);
      return;
    }
    const timer = setTimeout(() => setSlow(true), afterMS);
    return () => clearTimeout(timer);
  }, [active, afterMS]);
  return slow;
}
