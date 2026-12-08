import { useCallback, useEffect, useState } from "react";

const KEY = "demo-pincode";
const EVENT = "demo-pincode-change";

export function usePincode() {
  const [pincode, setPincodeState] = useState("");

  useEffect(() => {
    const read = () => {
      try {
        setPincodeState(window.localStorage.getItem(KEY) ?? "");
      } catch {
        // storage unavailable: stay empty
      }
    };
    read();
    window.addEventListener(EVENT, read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(EVENT, read);
      window.removeEventListener("storage", read);
    };
  }, []);

  const setPincode = useCallback((value: string) => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      // ignore
    }
    setPincodeState(value);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { pincode, setPincode };
}