import { useTheme } from "../context/ThemeContext.jsx";
import { motion, AnimatePresence } from "framer-motion";

const Sun = (p) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const Moon = (p) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

// Sliding day/night toggle switch. The knob slides between a sun (day) and a
// moon (night); clicking it kicks off the full-screen sky transition, passing
// its center so the swap is anchored to the control.
export default function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  return (
    <button
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to day theme" : "Switch to night theme"}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="relative grid h-8 w-16 grid-cols-2 place-items-center rounded-full border border-border bg-surface-2 transition-colors hover:bg-surface"
    >
      {/* Faint icons in the track marking each side */}
      <Sun className="text-muted opacity-60" />
      <Moon className="text-muted opacity-60" />

      {/* Sliding knob showing the current theme */}
      <motion.span
        className="absolute left-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-surface text-primary shadow-md"
        animate={{ x: isDark ? 32 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
          >
            {isDark ? <Moon /> : <Sun />}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </button>
  );
}
