import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext.jsx";

// Hand-placed so the star field looks designed, not random. {left, top, size, delay}
const STARS = [
  { l: "12%", t: "18%", s: 3, d: 0.05 }, { l: "24%", t: "34%", s: 2, d: 0.22 },
  { l: "18%", t: "58%", s: 2.5, d: 0.14 }, { l: "33%", t: "70%", s: 2, d: 0.3 },
  { l: "44%", t: "22%", s: 3, d: 0.1 }, { l: "58%", t: "13%", s: 2, d: 0.26 },
  { l: "67%", t: "30%", s: 2.5, d: 0.18 }, { l: "78%", t: "19%", s: 3, d: 0.34 },
  { l: "86%", t: "40%", s: 2, d: 0.24 }, { l: "72%", t: "60%", s: 2.5, d: 0.32 },
  { l: "60%", t: "72%", s: 2, d: 0.38 }, { l: "50%", t: "54%", s: 1.5, d: 0.44 },
  { l: "88%", t: "66%", s: 2, d: 0.28 }, { l: "8%", t: "40%", s: 1.5, d: 0.4 },
  { l: "40%", t: "82%", s: 2, d: 0.36 }, { l: "30%", t: "10%", s: 1.5, d: 0.2 },
];

const SHOOTERS = [
  { top: "15%", left: "12%", dx: 0.5, dy: 0.3, delay: 0.6 },
  { top: "24%", left: "54%", dx: 0.4, dy: 0.24, delay: 1.0 },
];

// Daytime flock — the day counterpart to night's stars. {top, left, size, drift dur, flap speed}
const BIRDS = [
  { top: "20%", left: "14%", size: 28, dur: 5.0, flap: 0.45 },
  { top: "30%", left: "38%", size: 20, dur: 6.0, flap: 0.5 },
  { top: "15%", left: "60%", size: 32, dur: 4.6, flap: 0.4 },
  { top: "34%", left: "80%", size: 18, dur: 5.6, flap: 0.55 },
];
const WING_REST = "M2 8 Q 7 2 12 8 Q 17 2 22 8";
const WING_FLAP = "M2 6 Q 7 9 12 6 Q 17 9 22 6";

// Daytime clouds — soft white puffs that drift slowly. `front: true` renders
// in front of the sun, others sit behind it. {top, left, scale, drift dur}
const CLOUDS = [
  { top: "12%", left: "14%", scale: 1.8, dur: 13, front: false },
  { top: "8%", left: "60%", scale: 2.3, dur: 16, front: false },
  { top: "30%", left: "72%", scale: 1.6, dur: 12, front: true },
  { top: "26%", left: "20%", scale: 2.0, dur: 14, front: true },
];

const SKY = {
  day: "linear-gradient(180deg, #7cc3ff 0%, #bfe4ff 48%, #fdf0d5 100%)",
  night: "linear-gradient(180deg, #050813 0%, #0b1130 52%, #141b3c 100%)",
  dusk: "linear-gradient(180deg, #1f2452 0%, #b3492c 55%, #ff9d4d 100%)",
};

// Arc angles (degrees). 0 = zenith, negative = east (rise side), positive =
// west (set side). ~±95 dips just below the horizon. The body leaving sweeps
// HIGH->SET; the body arriving sweeps RISE->HIGH.
const HIGH = -8;
const SET = 122;
const RISE = -128;
const ARC = { duration: 1.5, ease: "easeInOut" };

// A single soft drifting cloud built from overlapping circles. Hoisted so it
// doesn't remount on phase changes.
function Cloud({ c }) {
  return (
    <motion.div
      style={{ position: "absolute", top: c.top, left: c.left }}
      animate={{ x: [0, 30, 0] }}
      transition={{ duration: c.dur, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
    >
      <div style={{ position: "relative", width: 64, height: 30, transform: `scale(${c.scale})`, transformOrigin: "left center", filter: "drop-shadow(0 5px 7px rgba(120,150,200,0.25))" }}>
        <span style={{ position: "absolute", bottom: 0, left: 6, width: 52, height: 16, borderRadius: 9999, background: "#fff" }} />
        <span style={{ position: "absolute", bottom: 6, left: 4, width: 20, height: 20, borderRadius: 9999, background: "#fff" }} />
        <span style={{ position: "absolute", bottom: 8, left: 18, width: 28, height: 28, borderRadius: 9999, background: "#fff" }} />
        <span style={{ position: "absolute", bottom: 6, left: 38, width: 22, height: 22, borderRadius: 9999, background: "#fff" }} />
      </div>
    </motion.div>
  );
}

// One celestial body riding a pivoting arm anchored below the horizon, so it
// traces a real rise/set arc. Hoisted to module scope so it never remounts on
// phase changes (remounting would reset its angle and flash the body).
function Arm({ angle, start, R, children }) {
  return (
    <div style={{ position: "absolute", left: "50%", top: "100%" }}>
      <motion.div
        style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0" }}
        initial={{ rotate: start }}
        animate={{ rotate: angle }}
        transition={ARC}
      >
        <div style={{ position: "absolute", left: 0, top: -R }}>{children}</div>
      </motion.div>
    </div>
  );
}

// A full-screen sky that plays the time of day actually changing on each theme
// toggle: the sun (or moon) arcs across the sky, one setting in the west as the
// other rises in the east — the sky color crossfading through a sunset glow,
// stars fading in/out, plus shooting stars at night. The real theme is swapped
// while the sky covers the page, then the sky fades to reveal it.
export default function ThemeTransition() {
  const { transition, applyTheme, endTransition } = useTheme();
  if (!transition) return null;
  return <Sky key={transition.id} to={transition.to} applyTheme={applyTheme} endTransition={endTransition} />;
}

function Sky({ to, applyTheme, endTransition }) {
  const [phase, setPhase] = useState("in"); // in -> morph -> out
  const w = window.innerWidth;
  const h = window.innerHeight;
  const orb = Math.max(88, Math.min(w, h) * 0.13);
  const R = h * 0.66; // arc radius — big enough that bodies clear the horizon, small enough the peak stays on screen

  const goingNight = to === "dark";
  const fromMode = goingNight ? "day" : "night";
  const toMode = goingNight ? "night" : "day";
  const mode = phase === "in" ? fromMode : toMode;
  const morphing = phase !== "in";

  // Start angles (the "from" time of day) and current targets.
  const sunStart = goingNight ? HIGH : RISE;
  const moonStart = goingNight ? RISE : HIGH;
  const sunAngle = !morphing ? sunStart : (goingNight ? SET : HIGH);
  const moonAngle = !morphing ? moonStart : (goingNight ? HIGH : SET);

  useEffect(() => {
    if (phase !== "morph") return;
    const id = setTimeout(() => setPhase("out"), 1550);
    return () => clearTimeout(id);
  }, [phase]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: phase === "out" ? 0 : 1 }}
      transition={{ duration: phase === "out" ? 0.5 : 0.3, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (phase === "in") {
          applyTheme();
          setPhase("morph");
        } else if (phase === "out") {
          endTransition();
        }
      }}
    >
      {/* Sky color: day/night crossfade with a sunset glow peaking mid-morph */}
      <motion.div style={{ position: "absolute", inset: 0, background: SKY.day }} initial={{ opacity: fromMode === "day" ? 1 : 0 }} animate={{ opacity: mode === "day" ? 1 : 0 }} transition={ARC} />
      <motion.div style={{ position: "absolute", inset: 0, background: SKY.night }} initial={{ opacity: fromMode === "night" ? 1 : 0 }} animate={{ opacity: mode === "night" ? 1 : 0 }} transition={ARC} />
      <motion.div
        style={{ position: "absolute", inset: 0, background: SKY.dusk }}
        initial={{ opacity: 0 }}
        animate={{ opacity: morphing ? [0, 0.7, 0] : 0 }}
        transition={{ duration: ARC.duration, times: [0, 0.5, 1], ease: "easeInOut" }}
      />

      {/* Stars */}
      <motion.div className="absolute inset-0" initial={{ opacity: fromMode === "night" ? 1 : 0 }} animate={{ opacity: mode === "night" ? 1 : 0 }} transition={ARC}>
        {STARS.map((st, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute", left: st.l, top: st.t,
              width: st.s * 2, height: st.s * 2, borderRadius: "9999px",
              background: "#eaf1ff", boxShadow: "0 0 6px 1px rgba(180,210,255,0.9)",
            }}
            animate={{ opacity: mode === "night" ? [0.45, 1, 0.7] : 0 }}
            transition={{ duration: 1.6, delay: st.d, repeat: mode === "night" ? Infinity : 0, repeatType: "mirror" }}
          />
        ))}
      </motion.div>

      {/* Shooting stars while night takes over */}
      {goingNight && morphing &&
        SHOOTERS.map((sh, i) => (
          <motion.div
            key={`sh-${i}`}
            style={{ position: "absolute", top: sh.top, left: sh.left, width: 170, height: 2 }}
            initial={{ x: 0, y: 0, opacity: 0, rotate: 30 }}
            animate={{ x: w * sh.dx, y: h * sh.dy, opacity: [0, 1, 1, 0], rotate: 30 }}
            transition={{ duration: 0.8, delay: sh.delay, ease: "easeIn", times: [0, 0.12, 0.7, 1] }}
          >
            <div style={{ width: "100%", height: "100%", borderRadius: 2, background: "linear-gradient(90deg, transparent, rgba(190,215,255,0.95))" }} />
            <span style={{ position: "absolute", right: -2, top: -2, width: 6, height: 6, borderRadius: "9999px", background: "#fff", boxShadow: "0 0 10px 3px rgba(190,215,255,0.95)" }} />
          </motion.div>
        ))}

      {/* Clouds behind the sun — fade in with the day, drift slowly */}
      <motion.div className="absolute inset-0" initial={{ opacity: fromMode === "day" ? 1 : 0 }} animate={{ opacity: mode === "day" ? 1 : 0 }} transition={{ duration: 0.9, ease: "easeInOut" }}>
        {CLOUDS.filter((c) => !c.front).map((c, i) => <Cloud key={`cb-${i}`} c={c} />)}
      </motion.div>

      {/* Birds — fade in with the day, gently drift and flap */}
      <motion.div className="absolute inset-0" initial={{ opacity: fromMode === "day" ? 1 : 0 }} animate={{ opacity: mode === "day" ? 1 : 0 }} transition={{ duration: 0.9, ease: "easeInOut" }}>
        {BIRDS.map((b, i) => (
          <motion.svg
            key={`bird-${i}`}
            width={b.size}
            height={b.size * 0.6}
            viewBox="0 0 24 12"
            style={{ position: "absolute", top: b.top, left: b.left, overflow: "visible" }}
            animate={{ x: [0, 150], y: [0, -10, 0] }}
            transition={{
              x: { duration: b.dur, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
              y: { duration: b.dur / 2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
            }}
          >
            <motion.path
              fill="none"
              stroke="#33415f"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ d: WING_REST }}
              animate={{ d: [WING_REST, WING_FLAP] }}
              transition={{ duration: b.flap, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            />
          </motion.svg>
        ))}
      </motion.div>

      {/* Sun: glowing disc + slowly spinning sunburst */}
      <Arm angle={sunAngle} start={sunStart} R={R}>
        <motion.div
          style={{
            position: "absolute", left: -orb * 1.1, top: -orb * 1.1, width: orb * 2.2, height: orb * 2.2,
            background: "repeating-conic-gradient(from 0deg, rgba(255,178,60,0.5) 0deg 3deg, transparent 3deg 26deg)",
            WebkitMaskImage: "radial-gradient(circle, transparent 38%, #000 44%, transparent 72%)",
            maskImage: "radial-gradient(circle, transparent 38%, #000 44%, transparent 72%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
        <div
          style={{
            position: "absolute", left: -orb / 2, top: -orb / 2, width: orb, height: orb, borderRadius: "9999px",
            background: "radial-gradient(circle at 50% 42%, #fff7da, #ffc24d 52%, #ff9a2e 100%)",
            boxShadow: "0 0 60px 18px rgba(255,170,60,0.55)",
          }}
        />
      </Arm>

      {/* Clouds in front of the sun */}
      <motion.div className="absolute inset-0" initial={{ opacity: fromMode === "day" ? 1 : 0 }} animate={{ opacity: mode === "day" ? 1 : 0 }} transition={{ duration: 0.9, ease: "easeInOut" }}>
        {CLOUDS.filter((c) => c.front).map((c, i) => <Cloud key={`cf-${i}`} c={c} />)}
      </motion.div>

      {/* Moon: full, soft-glowing disc with subtle craters */}
      <Arm angle={moonAngle} start={moonStart} R={R}>
        <div
          style={{
            position: "absolute", left: -orb / 2, top: -orb / 2, width: orb, height: orb, borderRadius: "9999px",
            background: "radial-gradient(circle at 38% 34%, #ffffff, #dde4f3 55%, #b9c4dc 100%)",
            boxShadow: "0 0 50px 14px rgba(170,200,255,0.45)",
          }}
        >
          <span style={{ position: "absolute", left: "26%", top: "30%", width: orb * 0.16, height: orb * 0.16, borderRadius: "9999px", background: "rgba(150,165,200,0.5)" }} />
          <span style={{ position: "absolute", left: "58%", top: "52%", width: orb * 0.22, height: orb * 0.22, borderRadius: "9999px", background: "rgba(150,165,200,0.4)" }} />
          <span style={{ position: "absolute", left: "44%", top: "68%", width: orb * 0.12, height: orb * 0.12, borderRadius: "9999px", background: "rgba(150,165,200,0.45)" }} />
        </div>
      </Arm>
    </motion.div>
  );
}
