import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";

// Spartan coder loop: walks in, types through the stacks, celebrates, rests, repeats.
// Theme-reactive and falls back to a static frame for reduced-motion.

const CAM_LOOK_X = -5.0; // bias the scene right so it clears the overlaid text
// yaw the scene to face the camera (which sits off to the left)
const SCENE_YAW = -0.2;
const KB_X = 0, KB_Z = 2.4;

const ORDER = ["MERN", "Java", "C++", "Deploy"];
const TAB_COLOR = { MERN: "#3ad0c0", Java: "#ffb454", "C++": "#6eb4ff", Deploy: "#a882ff" };
const SNIPPETS = {
  MERN: ["const app = express();", "app.get('/api/data',(req,res)=>{", "  res.json(items);", "});", "app.listen(5000);"],
  Java: ["@RestController", "class Api {", '  @GetMapping("/run")', "  String go(){ return ok(); }", "}"],
  "C++": ["int main() {", "  for(int i=0;i<n;i++)", "    total += f(i);", "  return total;", "}"],
  Deploy: ["$ git push origin main", "$ npm run deploy", "> building...", "> ✓ DEPLOYED LIVE"],
};
const T = { enter: 2.0, MERN: 1.5, Java: 1.5, "C++": 1.5, Deploy: 1.5, turn: 0.5, cheer: 2.0, settle: 0.5, wait: 5.0, turnback: 0.5 };

function makeScreenTexture() {
  const c = document.createElement("canvas");
  c.width = 900; c.height = 560;
  return { canvas: c, ctx: c.getContext("2d"), tex: new THREE.CanvasTexture(c) };
}

function drawScreen(ctx, tex, tab, shown, partial, opt = {}) {
  ctx.fillStyle = "#0a0d16"; ctx.fillRect(0, 0, 900, 560);
  if (opt.idle) {
    ctx.textAlign = "center";
    ctx.fillStyle = "#3ad0c0"; ctx.font = "600 30px monospace";
    ctx.fillText("✓ deployed live", 450, 280);
    ctx.fillStyle = "#39415a"; ctx.font = "24px monospace";
    ctx.fillText("// ready for the next build", 450, 322);
    ctx.textAlign = "left"; tex.needsUpdate = true; return;
  }
  ctx.fillStyle = "#ff5f56"; ctx.beginPath(); ctx.arc(26, 30, 8, 0, 7); ctx.fill();
  ctx.fillStyle = "#ffbd2e"; ctx.beginPath(); ctx.arc(52, 30, 8, 0, 7); ctx.fill();
  ctx.fillStyle = "#27c93f"; ctx.beginPath(); ctx.arc(78, 30, 8, 0, 7); ctx.fill();
  ctx.font = "600 28px monospace"; let tx = 120;
  ORDER.forEach((tb) => {
    const on = tb === tab;
    ctx.fillStyle = on ? TAB_COLOR[tb] : "#39415a";
    ctx.fillText(tb, tx, 40);
    if (on) ctx.fillRect(tx, 50, ctx.measureText(tb).width, 4);
    tx += ctx.measureText(tb).width + 30;
  });
  ctx.strokeStyle = "#1c2236"; ctx.beginPath(); ctx.moveTo(0, 68); ctx.lineTo(900, 68); ctx.stroke();
  const lines = SNIPPETS[tab]; ctx.font = "36px monospace";
  const LH = 60, top = 126;
  for (let i = 0; i < shown; i++) {
    const ln = lines[i] || "";
    ctx.fillStyle = "#39415a"; ctx.fillText(String(i + 1).padStart(2, " "), 18, top + i * LH);
    ctx.fillStyle = ln.indexOf("✓") >= 0 ? "#3ad0c0" : (ln.trim().startsWith("$") || ln.trim().startsWith(">") ? "#8c94ac" : "#d4dbf0");
    ctx.fillText(ln, 66, top + i * LH);
  }
  if (partial !== null && partial !== undefined) {
    const i = shown;
    ctx.fillStyle = "#39415a"; ctx.fillText(String(i + 1).padStart(2, " "), 18, top + i * LH);
    ctx.fillStyle = TAB_COLOR[tab];
    ctx.fillText(partial + (Math.floor(Date.now() / 300) % 2 ? "█" : ""), 66, top + i * LH);
  }
  if (opt.hooray) {
    ctx.fillStyle = "rgba(168,130,255,0.16)"; ctx.fillRect(0, 0, 900, 560);
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffb454"; ctx.font = "800 92px monospace"; ctx.fillText("HOORAY!", 450, 300);
    ctx.fillStyle = "#3ad0c0"; ctx.font = "600 32px monospace"; ctx.fillText("✓ deployed live", 450, 362);
    ctx.textAlign = "left";
  }
  tex.needsUpdate = true;
}

function SpartanRig({ isDark }) {
  const { scene } = useThree();
  const refs = useRef({});
  const screen = useMemo(makeScreenTexture, []);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Build the rig once
  const root = useMemo(() => {
    const C_TEAL = 0x3ad0c0, C_RED2 = 0xb1342a;
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe0b487, roughness: 0.85 });
    const beardMat = new THREE.MeshStandardMaterial({ color: 0xdedede, roughness: 0.9 });
    const armorMat = new THREE.MeshStandardMaterial({ color: 0x9a7b45, roughness: 0.55, metalness: 0.35 });
    const redMat = new THREE.MeshStandardMaterial({ color: C_RED2, roughness: 0.7 });
    const tunicMat = new THREE.MeshStandardMaterial({ color: 0x7a2b22, roughness: 0.9 });

    const grp = new THREE.Group();

    // monitor
    const monGroup = new THREE.Group(); monGroup.position.set(0, 0, -1.0); grp.add(monGroup);
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(5.0, 3.1, 0.24), new THREE.MeshStandardMaterial({ color: isDark ? 0x39415a : 0x0a0c14, roughness: 0.5 }));
    bezel.position.set(0, 2.85, 0); bezel.castShadow = true; monGroup.add(bezel);
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.8, 12), new THREE.MeshStandardMaterial({ color: isDark ? 0x2e3550 : 0x14171f }));
    stand.position.set(0, 0.85, 0); monGroup.add(stand);
    const mbase = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.08, 20), new THREE.MeshStandardMaterial({ color: isDark ? 0x2e3550 : 0x14171f }));
    mbase.position.set(0, 0.45, 0); monGroup.add(mbase);
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.65, 2.9), new THREE.MeshBasicMaterial({ map: screen.tex }));
    screenMesh.position.set(0, 2.85, 0.14); monGroup.add(screenMesh);

    // keyboard
    const kbGroup = new THREE.Group(); kbGroup.position.set(0, 0.12, 1.6); grp.add(kbGroup);
    kbGroup.add(new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.16, 1.0), new THREE.MeshStandardMaterial({ color: isDark ? 0x2e3550 : 0x12151f, roughness: 0.7 })));
    const keys = [];
    for (let r = 0; r < 4; r++) for (let cc = 0; cc < 9; cc++) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.13, 0.25), new THREE.MeshStandardMaterial({ color: isDark ? 0x4a5575 : 0x283047, roughness: 0.6 }));
      k.position.set(-1.2 + cc * 0.3, 0.15, -0.33 + r * 0.22); kbGroup.add(k); keys.push(k);
    }
    refs.current.keys = keys;

    // character
    const charG = new THREE.Group(); grp.add(charG); refs.current.charG = charG;
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.52, 14), skinMat); chest.position.y = 1.0; chest.scale.z = 0.7; chest.castShadow = true; charG.add(chest); refs.current.chest = chest;
    const abs = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.28, 14), skinMat); abs.position.y = 0.7; abs.scale.z = 0.7; charG.add(abs);
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 0.38, 14), tunicMat); skirt.position.y = 0.42; skirt.scale.z = 0.8; charG.add(skirt);
    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.66, 0.48), redMat); sash.position.set(0, 0.96, 0.05); sash.rotation.z = 0.55; charG.add(sash);
    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 14, 0, Math.PI * 2, 0, Math.PI / 2), armorMat); pauldron.position.set(0.34, 1.16, 0); pauldron.castShadow = true; charG.add(pauldron);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.15, 10), skinMat); neck.position.y = 1.34; charG.add(neck);

    const head = new THREE.Group(); head.position.y = 1.55; charG.add(head); refs.current.head = head;
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.3, 22, 22), skinMat); skull.scale.set(1, 1.05, 0.96); skull.castShadow = true; head.add(skull);
    const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 18), skinMat); jaw.position.set(0, -0.11, 0.02); jaw.scale.set(0.92, 0.7, 0.95); head.add(jaw);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.15, 8), skinMat); nose.position.set(0, -0.02, -0.28); nose.rotation.x = -Math.PI / 2 * 1.1; head.add(nose);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.1), skinMat); brow.position.set(0, 0.08, -0.25); head.add(brow);
    const eyeW = new THREE.MeshStandardMaterial({ color: 0xf2efe8 });
    const pupilM = new THREE.MeshBasicMaterial({ color: 0x2a2a2a });
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), eyeW); eL.position.set(-0.12, 0, -0.25); head.add(eL);
    const eR = eL.clone(); eR.position.x = 0.12; head.add(eR);
    const pL = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), pupilM); pL.position.set(-0.12, 0, -0.3); head.add(pL);
    const pR = pL.clone(); pR.position.x = 0.12; head.add(pR);
    const beard = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 18), beardMat); beard.position.set(0, -0.15, 0); beard.scale.set(1, 0.9, 1.02); head.add(beard);
    const stache = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.1), beardMat); stache.position.set(0, -0.09, -0.26); head.add(stache);
    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), skinMat); earL.position.set(-0.29, 0, 0); earL.scale.set(0.6, 1, 0.8); head.add(earL);
    const earR = earL.clone(); earR.position.x = 0.29; head.add(earR);
    const paint = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.4, 0.02), redMat); paint.position.set(-0.12, 0.05, -0.29); head.add(paint);
    const crestBase = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 8, 18, Math.PI), armorMat); crestBase.position.set(0, 0.17, 0); crestBase.rotation.y = Math.PI / 2; head.add(crestBase);
    for (let i = 0; i < 7; i++) { const pl = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.2, 6), redMat); pl.position.set(0, 0.32, -0.2 + i * 0.065); head.add(pl); }

    function makeArm(side) {
      const g = new THREE.Group(); g.position.set(side * 0.32, 1.16, 0);
      const up = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.38, 10), skinMat); up.position.y = -0.19; up.castShadow = true; g.add(up);
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.34, 10), skinMat); fore.position.y = -0.52; g.add(fore);
      const gaunt = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.15, 10), armorMat); gaunt.position.y = -0.48; g.add(gaunt);
      const fist = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), skinMat); fist.position.y = -0.7; g.add(fist);
      charG.add(g); return g;
    }
    const armL = makeArm(-1), armR = makeArm(1);
    refs.current.armL = armL; refs.current.armR = armR;

    function makeLeg(side) {
      const g = new THREE.Group(); g.position.set(side * 0.14, 0.48, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.32, 10), skinMat); thigh.position.y = -0.16; thigh.castShadow = true; g.add(thigh);
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.3, 10), skinMat); shin.position.y = -0.45; g.add(shin);
      const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.17, 10), armorMat); greave.position.y = -0.43; g.add(greave);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.1, 0.26), new THREE.MeshStandardMaterial({ color: 0x5a3a22 })); foot.position.set(0, -0.62, -0.05); g.add(foot);
      charG.add(g); return g;
    }
    const legL = makeLeg(-1), legR = makeLeg(1);
    refs.current.legL = legL; refs.current.legR = legR;

    const axe = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.95, 8), new THREE.MeshStandardMaterial({ color: 0x4a3120, roughness: 0.8 })); axe.add(handle);
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.28, 8), new THREE.MeshStandardMaterial({ color: 0x6b4a2a })); wrap.position.y = 0.28; axe.add(wrap);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.38, 0.48), new THREE.MeshStandardMaterial({ color: 0xc2cad6, roughness: 0.35, metalness: 0.55 })); blade.position.set(0, -0.42, 0.15); axe.add(blade);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.38, 0.11), new THREE.MeshStandardMaterial({ color: 0xeef2f8, metalness: 0.6 })); edge.position.set(0, -0.42, 0.42); axe.add(edge);
    const rune = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.19, 0.02), new THREE.MeshBasicMaterial({ color: C_TEAL })); rune.position.set(0, -0.42, 0.4); axe.add(rune);
    armR.add(axe); axe.position.set(0, -0.74, 0); axe.rotation.z = 0.1;
    refs.current.axe = axe; refs.current.rune = rune;

    charG.position.set(-9, 0, KB_Z);
    grp.rotation.y = SCENE_YAW; // face the scene toward the camera
    return grp;
  }, [screen, isDark]);

  // animation state
  const st = useRef({ mode: "enter", mt: 0, ti: 0, conf: null });

  function resetPose() {
    const r = refs.current;
    r.armL.rotation.set(0, 0, 0); r.armR.rotation.set(0, 0, 0);
    r.armL.position.set(-0.32, 1.16, 0); r.armR.position.set(0.32, 1.16, 0);
    r.axe.rotation.set(0, 0, 0.1); r.axe.position.set(0, -0.74, 0);
    r.head.rotation.set(0, 0, 0); r.chest.scale.set(1, 1, 0.7);
    r.charG.rotation.set(0, 0, 0);
    r.legL.rotation.set(0, 0, 0); r.legR.rotation.set(0, 0, 0);
    r.legL.position.x = -0.14; r.legR.position.x = 0.14;
  }
  function walkLegs(t) { refs.current.legL.rotation.x = Math.sin(t * 10) * 0.6; refs.current.legR.rotation.x = -Math.sin(t * 10) * 0.6; }
  function clearConf() { if (st.current.conf) { st.current.conf.forEach((m) => scene.remove(m)); st.current.conf = null; } }
  function spawnConf() {
    const conf = [];
    for (let i = 0; i < 50; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: [0x6eb4ff, 0xa882ff, 0x3ad0c0, 0xffb454][i % 4] }));
      m.position.set((Math.random() - 0.5) * 5, 6 + Math.random() * 2.5, KB_Z + (Math.random() - 0.5) * 2.5);
      m.userData = { vy: -(1.2 + Math.random() * 2), vx: (Math.random() - 0.5) * 1.5, r: Math.random() * 0.35 };
      scene.add(m); conf.push(m);
    }
    st.current.conf = conf;
  }

  useFrame((state, dtRaw) => {
    const r = refs.current;
    const dt = Math.min(dtRaw, 0.05);
    const t = state.clock.elapsedTime;
    const s = st.current;
    s.mt += dt;
    r.keys.forEach((k) => (k.position.y = 0.15));

    // Reduced motion: hold a calm idle frame, no looping animation
    if (reduceMotion.current) {
      r.charG.position.set(KB_X, 0, KB_Z); r.charG.rotation.y = Math.PI;
      drawScreen(screen.ctx, screen.tex, "Deploy", 0, null, { idle: true });
      return;
    }

    const ctx = screen.ctx, tex = screen.tex;

    if (s.mode === "enter") {
      const p = Math.min(s.mt / T.enter, 1);
      r.charG.position.x = -9 + (KB_X + 9) * p;
      // Side-view walk: face the direction of travel (+x), then pivot to the
      // monitor over the last 25% as he reaches the keyboard.
      const turnP = Math.max(0, (p - 0.75) / 0.25);
      r.charG.rotation.y = (-Math.PI / 2) * (1 - turnP);
      r.charG.position.y = Math.abs(Math.sin(t * 10)) * 0.12; walkLegs(t); r.axe.rotation.z = 0.25;
      drawScreen(ctx, tex, "MERN", 0, null);
      if (p >= 1) { s.mode = "type"; s.mt = 0; s.ti = 0; r.legL.rotation.x = 0; r.legR.rotation.x = 0; }
    } else if (s.mode === "type") {
      const tab = ORDER[s.ti]; const p = Math.min(s.mt / T[tab], 1); const jump = Math.abs(Math.sin(t * 8));
      r.charG.position.x = KB_X + Math.sin(t * 8) * 0.04; r.charG.position.y = jump * 0.13; r.charG.rotation.y = 0;
      r.armL.rotation.set(0.95 + jump * 0.5, 0, -0.05); r.armR.rotation.set(0.95 + jump * 0.5, 0, 0.05); r.axe.rotation.z = 0.1;
      r.legL.rotation.x = 0; r.legR.rotation.x = 0;
      if (jump > 0.6) r.keys[Math.floor(Math.random() * r.keys.length)].position.y = 0.09;
      const lines = SNIPPETS[tab], total = lines.length, shownF = p * total, shown = Math.floor(shownF);
      const partial = shown < total ? lines[shown].slice(0, Math.floor((shownF - shown) * lines[shown].length)) : null;
      drawScreen(ctx, tex, tab, shown, partial);
      if (p >= 1) { s.ti++; s.mt = 0; if (s.ti >= ORDER.length) { s.mode = "turn"; s.mt = 0; resetPose(); r.charG.position.x = KB_X; } }
    } else if (s.mode === "turn") {
      const p = Math.min(s.mt / T.turn, 1); r.charG.rotation.y = p * Math.PI; r.charG.position.y = 0;
      drawScreen(ctx, tex, "Deploy", SNIPPETS.Deploy.length, null);
      if (p >= 1) { s.mode = "cheer"; s.mt = 0; }
    } else if (s.mode === "cheer") {
      r.charG.rotation.y = Math.PI; r.charG.position.y = 0; r.charG.position.x = KB_X;
      r.legL.position.x = -0.26; r.legR.position.x = 0.26; r.legL.rotation.set(0, 0, -0.12); r.legR.rotation.set(0, 0, 0.12);
      const sway = Math.sin(t * 1.8) * 0.05; r.armR.rotation.set(2.95 + sway, 0, -0.22); r.armL.rotation.set(0.15, 0, 0.28);
      r.axe.rotation.z = -0.15; r.head.rotation.x = -0.12; r.head.rotation.z = Math.sin(t * 1.8) * 0.04; r.chest.scale.set(1, 1, 0.76 + Math.sin(t * 1.8) * 0.02);
      r.rune.material.color.setHSL(0.5, 1, 0.5 + Math.sin(t * 6) * 0.2);
      drawScreen(ctx, tex, "Deploy", SNIPPETS.Deploy.length, null, { hooray: true });
      if (!s.conf) spawnConf();
      s.conf.forEach((m) => { m.position.y += m.userData.vy * dt; m.position.x += m.userData.vx * dt; m.rotation.x += m.userData.r; m.rotation.y += m.userData.r; });
      if (s.mt >= T.cheer) { s.mode = "settle"; s.mt = 0; clearConf(); }
    } else if (s.mode === "settle") {
      const p = Math.min(s.mt / T.settle, 1);
      r.charG.rotation.y = Math.PI; r.charG.position.set(KB_X, 0, KB_Z);
      r.legL.position.x = -0.22; r.legR.position.x = 0.22; r.legL.rotation.set(0, 0, -0.08); r.legR.rotation.set(0, 0, 0.08);
      r.armR.rotation.set(0.5 * p + 2.95 * (1 - p), 0, -0.1);
      r.armL.rotation.set(0.5 * p + 0.15 * (1 - p), 0, 0.1 * p + 0.28 * (1 - p));
      r.axe.rotation.z = Math.PI * p * 0.5;
      r.head.rotation.x = -0.12 * (1 - p);
      drawScreen(ctx, tex, "Deploy", 0, null, { idle: true });
      if (p >= 1) { s.mode = "wait"; s.mt = 0; }
    } else if (s.mode === "wait") {
      r.charG.rotation.y = Math.PI;
      const shift = Math.sin(s.mt * 1.1) * 0.06;
      r.charG.position.set(KB_X + shift, 0, KB_Z); r.charG.rotation.z = shift * 0.4;
      r.legL.rotation.set(0, 0, -0.08 + shift * 0.3); r.legR.rotation.set(0, 0, 0.08 + shift * 0.3);
      r.axe.rotation.set(0, 0, Math.PI * 0.5);
      r.armR.rotation.set(0.95, 0, -0.35); r.armL.rotation.set(0.95, 0, 0.35);
      const breath = Math.sin(s.mt * 1.6); r.chest.scale.set(1, 1 + breath * 0.05, 0.7);
      const nod = Math.max(0, Math.sin(s.mt * 2.5 - 1)) * 0.12;
      r.head.rotation.set(0.05 - nod, Math.sin(s.mt * 0.7) * 0.3, Math.sin(s.mt * 0.9) * 0.04);
      drawScreen(ctx, tex, "Deploy", 0, null, { idle: true });
      if (s.mt >= T.wait) { s.mode = "turnback"; s.mt = 0; resetPose(); r.charG.rotation.y = Math.PI; }
    } else if (s.mode === "turnback") {
      const p = Math.min(s.mt / T.turnback, 1); r.charG.rotation.y = Math.PI * (1 - p); r.charG.rotation.z = 0;
      drawScreen(ctx, tex, "MERN", 0, null);
      if (p >= 1) { s.mode = "type"; s.mt = 0; s.ti = 0; r.charG.rotation.set(0, 0, 0); resetPose(); r.charG.position.set(KB_X, 0, KB_Z); }
    }
  });

  return <primitive object={root} />;
}

function Rig() {
  const { camera } = useThree();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    camera.position.x = CAM_LOOK_X + Math.sin(t * 0.18) * 0.3;
    camera.position.y = 2.9;
    camera.position.z = camera.userData.dist || 12;
    camera.lookAt(CAM_LOOK_X, 1.9, 0);
  });
  return null;
}

export default function HeroScene() {
  const { isDark } = useTheme();
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 50, position: [CAM_LOOK_X, 2.9, 12] }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ camera, size }) => {
        camera.userData.dist = size.width / size.height < 1.4 ? 13.5 : 12;
        camera.position.z = camera.userData.dist;
      }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 9, 7]} intensity={0.85} />
      <pointLight position={[-4, 3, 5]} intensity={1.0} distance={60} color="#6eb4ff" />
      <pointLight position={[4, 2, 3]} intensity={0.5} distance={50} color="#ffb454" />
      <pointLight position={[1.4, 3, 0.5]} intensity={0.7} distance={16} color="#88bbff" />
      <SpartanRig isDark={isDark} />
      <Rig />
    </Canvas>
  );
}
