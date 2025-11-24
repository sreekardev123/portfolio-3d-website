import { useTheme } from "../theme/ThemeContext";
import { useEffect, useRef } from "react";

export default function ThemePicker() {
  const { theme, setTheme, themes } = useTheme();
  const indexRef = useRef(themes.findIndex(t => t === theme));

  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % themes.length;
      setTheme(themes[indexRef.current]);
    }, 5000); // 5 seconds
    return () => clearInterval(interval);
  }, [setTheme, themes]);

  return null; // No visible UI!
}
