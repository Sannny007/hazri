import { useEffect, useRef, useState } from "react";

export function useCountUp(
  target: number,
  duration = 900,
  decimals = 0,
): number {
  const [value, setValue] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    const startValue = current.current;
    const startTime = Date.now();
    const factor = 10 ** decimals;
    let frame = 0;

    const tick = () => {
      const p = Math.min((Date.now() - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      current.current = startValue + (target - startValue) * eased;

      setValue(Math.round(current.current * factor) / factor);
      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, decimals]);

  return value;
}
