import { useRef, useMemo, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { allSkills } from "../data/skills.js";
import { metaFor } from "./skillIcons.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

function fibonacciSphere(n, radius) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius]);
  }
  return pts;
}

// Relative luminance (0..1) of a #rrggbb color.
function lumOf(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}
// Mix two #rrggbb colors by t (0..1).
function mix(a, b, t) {
  const na = parseInt(a.slice(1), 16), nb = parseInt(b.slice(1), 16);
  const r = Math.round(((na >> 16) & 255) * (1 - t) + ((nb >> 16) & 255) * t);
  const g = Math.round(((na >> 8) & 255) * (1 - t) + ((nb >> 8) & 255) * t);
  const bl = Math.round((na & 255) * (1 - t) + (nb & 255) * t);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}
// Keep the box readable against the card: lift very dark logos in dark mode,
// darken very light ones in light mode.
function boxColor(hex, isDark) {
  const l = lumOf(hex);
  if (isDark && l < 0.22) return mix(hex, "#e8ecf8", 0.45);
  if (!isDark && l > 0.82) return mix(hex, "#181b28", 0.4);
  return hex;
}

// Fit a label into `maxW` using up to `maxLines` lines, shrinking the font
// (30→20px) until it fits. Wraps on spaces; long single words just shrink.
function layoutLabel(ctx, label, maxW, maxLines) {
  for (let size = 30; size >= 20; size -= 2) {
    ctx.font = `600 ${size}px sans-serif`;
    const words = label.split(" ");
    const lines = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (!cur || ctx.measureText(test).width <= maxW) cur = test;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    if (lines.length <= maxLines && lines.every((l) => ctx.measureText(l).width <= maxW))
      return { lines, size };
  }
  return { lines: [label], size: 20 };
}

function makeTileTexture(label, color, isDark) {
  const dpr = 2, W = 256, H = 120;
  const c = document.createElement("canvas");
  c.width = W * dpr; c.height = H * dpr;
  const ctx = c.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.fillStyle = isDark ? "rgba(20,24,38,0.92)" : "rgba(255,255,255,0.94)";
  const box = boxColor(color, isDark);
  ctx.strokeStyle = box; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(3, 3, W - 6, H - 6, 18); ctx.fill(); ctx.stroke();
  // Icon box
  const BX = 16, BY = H / 2 - 28, BS = 56;
  ctx.fillStyle = box;
  ctx.beginPath(); ctx.roundRect(BX, BY, BS, BS, 14); ctx.fill();
  // Foreground (logo / letter) color: contrast against the box.
  const fg = lumOf(box) > 0.6 ? "#10131c" : "#ffffff";
  ctx.fillStyle = fg;
  const meta = metaFor(label);
  if (meta.path) {
    // Draw the real 24x24 SVG logo centered in the box at ~64% size.
    const pad = BS * 0.18, target = BS - pad * 2, s = target / 24;
    ctx.save();
    ctx.translate(BX + pad, BY + pad);
    ctx.scale(s, s);
    ctx.fill(new Path2D(meta.path));
    ctx.restore();
  } else {
    ctx.font = "700 24px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(meta.letter, BX + BS / 2, BY + BS / 2 + 1);
  }
  // Label — wrap onto up to 2 lines, shrinking the font for long single words.
  const TX = 84, maxW = W - TX - 14;
  ctx.fillStyle = isDark ? "#e8ecf8" : "#181b28";
  ctx.textAlign = "left"; ctx.textBaseline = "middle";
  const { lines, size } = layoutLabel(ctx, label, maxW, 2);
  ctx.font = `600 ${size}px sans-serif`;
  const lh = size + 4;
  const startY = H / 2 + 1 - ((lines.length - 1) * lh) / 2;
  lines.forEach((ln, i) => ctx.fillText(ln, TX, startY + i * lh));
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter; tex.anisotropy = 4;
  return { tex, aspect: W / H };
}

function Tile({ position, label, color, isDark }) {
  const { tex, aspect } = useMemo(() => makeTileTexture(label, color, isDark), [label, color, isDark]);
  const scale = 1.15;
  return (
    <sprite position={position} scale={[scale * aspect, scale, 1]}>
      <spriteMaterial map={tex} transparent depthWrite={false} />
    </sprite>
  );
}

function Globe({ isDark }) {
  const group = useRef();
  const { gl } = useThree();
  const radius = 4.6;
  const positions = useMemo(() => fibonacciSphere(allSkills.length, radius), []);
  const drag = useRef({ active: false, lastX: 0, lastY: 0 });
  const velocity = useRef({ x: 0, y: 0.0025 });
  const resumeAt = useRef(0);

  useEffect(() => {
    const el = gl.domElement;
    const down = (e) => { drag.current.active = true; const p = e.touches ? e.touches[0] : e; drag.current.lastX = p.clientX; drag.current.lastY = p.clientY; };
    const move = (e) => {
      if (!drag.current.active) return;
      const p = e.touches ? e.touches[0] : e;
      const dx = p.clientX - drag.current.lastX, dy = p.clientY - drag.current.lastY;
      drag.current.lastX = p.clientX; drag.current.lastY = p.clientY;
      if (group.current) { group.current.rotation.y += dx * 0.006; group.current.rotation.x += dy * 0.006; }
      velocity.current = { x: dy * 0.0006, y: dx * 0.0012 };
    };
    const up = () => { if (!drag.current.active) return; drag.current.active = false; resumeAt.current = performance.now() + 5000; };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, [gl]);

  useFrame(() => {
    if (!group.current || drag.current.active) return;
    const now = performance.now();
    if (now >= resumeAt.current) { velocity.current.x *= 0.95; velocity.current.y += (0.0025 - velocity.current.y) * 0.02; }
    group.current.rotation.y += velocity.current.y;
    group.current.rotation.x += velocity.current.x;
  });

  return (
    <group ref={group}>
      {positions.map((pos, i) => (
        <Tile key={allSkills[i].label + i} position={pos} label={allSkills[i].label} color={metaFor(allSkills[i].label).color} isDark={isDark} />
      ))}
    </group>
  );
}

export default function SkillGlobe() {
  const { isDark } = useTheme();
  const [webgl, setWebgl] = useState(true);
  useEffect(() => {
    try { const c = document.createElement("canvas"); setWebgl(!!(c.getContext("webgl") || c.getContext("experimental-webgl"))); }
    catch { setWebgl(false); }
  }, []);

  if (!webgl) {
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {allSkills.map((s) => (
          <span key={s.label} className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-sm" style={{ color: metaFor(s.label).color }}>
            {s.label}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="h-[380px] w-full cursor-grab touch-none active:cursor-grabbing sm:h-[500px]">
      <Canvas camera={{ position: [0, 0, 12], fov: 50 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <Globe isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
}
