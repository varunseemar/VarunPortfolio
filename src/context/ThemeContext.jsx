import { createContext, useContext, useEffect, useRef, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    // Default to dark on first visit; remember the visitor's choice after that.
    return localStorage.getItem("theme") || "dark";
  });

  // Drives the full-screen ripple reveal. null = no transition in flight.
  // { x, y, to, id } where x/y are viewport coords of the click.
  const [transition, setTransition] = useState(null);
  const idRef = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const flip = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  // origin = { x, y } viewport coords of the click. Without it (or with
  // reduced motion) we just switch instantly.
  const toggle = (origin) => {
    if (transition) return; // ignore clicks mid-transition
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!origin || reduce) {
      flip();
      return;
    }
    idRef.current += 1;
    setTransition({ x: origin.x, y: origin.y, to: theme === "dark" ? "light" : "dark", id: idRef.current });
  };

  // Called by the overlay the instant the ripple fully covers the screen,
  // so the theme swap (and any 3D re-theme) happens hidden underneath.
  const applyTheme = () => flip();
  const endTransition = () => setTransition(null);

  return (
    <ThemeContext.Provider
      value={{ theme, toggle, isDark: theme === "dark", transition, applyTheme, endTransition }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
