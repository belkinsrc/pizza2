import { useCallback, useEffect, useState } from "react";

function useResendTimer(cooldownSeconds: number, isActive: boolean) {
  const [remaining, setRemaining] = useState(0);

  const restart = useCallback(() => {
    setRemaining(cooldownSeconds);
  }, [cooldownSeconds]);

  useEffect(() => {
    if (!isActive) {
      setRemaining(0);
      return;
    }

    setRemaining(cooldownSeconds);
  }, [isActive, cooldownSeconds]);

  useEffect(() => {
    if (!isActive || remaining <= 0) {
      return;
    }

    const timeoutId = setTimeout(() => {
      setRemaining((current) => current - 1);
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isActive, remaining]);

  return {
    remaining,
    isCoolingDown: remaining > 0,
    restart,
  };
}

export { useResendTimer };
