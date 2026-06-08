"use client";

import { useState, useRef, useEffect } from "react";

// ── SVG Coloring Pages ───────────────────────────────────────────────────────

const PAGES = [
  {
    id: "butterfly",
    title: "Butterfly",
    emoji: "🦋",
    thumb: "#FFB3DE",
    svg: (
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <ellipse id="body" cx="200" cy="200" rx="12" ry="60" fill="#e0e0e0" stroke="#222" strokeWidth="2.5" />
        <circle id="head" cx="200" cy="132" r="14" fill="#e0e0e0" stroke="#222" strokeWidth="2.5" />
        <line x1="195" y1="120" x2="170" y2="90" stroke="#222" strokeWidth="2" />
        <circle cx="168" cy="88" r="4" fill="#e0e0e0" stroke="#222" strokeWidth="1.5" />
        <line x1="205" y1="120" x2="230" y2="90" stroke="#222" strokeWidth="2" />
        <circle cx="232" cy="88" r="4" fill="#e0e0e0" stroke="#222" strokeWidth="1.5" />
        <path id="wing-lu" d="M192 160 Q120 80 60 100 Q30 160 80 200 Q120 220 192 210 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="wing-ll" d="M192 210 Q110 230 80 270 Q90 320 140 300 Q180 280 195 250 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="wing-ru" d="M208 160 Q280 80 340 100 Q370 160 320 200 Q280 220 208 210 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="wing-rl" d="M208 210 Q290 230 320 270 Q310 320 260 300 Q220 280 205 250 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <circle id="spot-lu1" cx="120" cy="145" r="18" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <circle id="spot-lu2" cx="155" cy="175" r="12" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <circle id="spot-ru1" cx="280" cy="145" r="18" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <circle id="spot-ru2" cx="245" cy="175" r="12" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <circle id="spot-ll1" cx="125" cy="265" r="14" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <circle id="spot-rl1" cx="275" cy="265" r="14" fill="#fff" stroke="#222" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "house",
    title: "Cozy House",
    emoji: "🏠",
    thumb: "#B3D9FF",
    svg: (
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <rect id="sky" x="0" y="0" width="400" height="400" fill="#f0f8ff" stroke="none" />
        <circle id="sun" cx="340" cy="60" r="35" fill="#fff" stroke="#222" strokeWidth="2" />
        <ellipse id="cloud1" cx="80" cy="70" rx="45" ry="25" fill="#fff" stroke="#222" strokeWidth="2" />
        <ellipse id="cloud1b" cx="110" cy="60" rx="30" ry="20" fill="#fff" stroke="#222" strokeWidth="2" />
        <ellipse id="cloud2" cx="200" cy="50" rx="40" ry="22" fill="#fff" stroke="#222" strokeWidth="2" />
        <rect id="grass" x="0" y="320" width="400" height="80" fill="#e8f5e9" stroke="#222" strokeWidth="2" />
        <rect id="walls" x="80" y="200" width="240" height="130" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <polygon id="roof" points="60,210 200,90 340,210" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <rect id="chimney" x="270" y="120" width="30" height="55" fill="#f0f0f0" stroke="#222" strokeWidth="2" />
        <rect id="door" x="165" y="270" width="70" height="60" rx="5" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <circle id="doorknob" cx="225" cy="303" r="5" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <rect id="win-left" x="95" y="225" width="65" height="55" rx="4" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <line x1="127" y1="225" x2="127" y2="280" stroke="#222" strokeWidth="1.5" />
        <line x1="95" y1="252" x2="160" y2="252" stroke="#222" strokeWidth="1.5" />
        <rect id="win-right" x="240" y="225" width="65" height="55" rx="4" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <line x1="272" y1="225" x2="272" y2="280" stroke="#222" strokeWidth="1.5" />
        <line x1="240" y1="252" x2="305" y2="252" stroke="#222" strokeWidth="1.5" />
        <path id="path" d="M165 330 Q200 325 235 330 L250 400 L150 400 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <rect id="trunk-l" x="22" y="290" width="16" height="40" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <polygon id="tree-l" points="30,180 5,300 55,300" fill="#e8f5e9" stroke="#222" strokeWidth="2" />
        <rect id="trunk-r" x="362" y="290" width="16" height="40" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <polygon id="tree-r" points="370,180 345,300 395,300" fill="#e8f5e9" stroke="#222" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "fish",
    title: "Happy Fish",
    emoji: "🐟",
    thumb: "#B3FFD9",
    svg: (
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <rect id="water" x="0" y="0" width="400" height="400" fill="#f0faff" stroke="none" />
        <circle id="bubble1" cx="320" cy="80" r="12" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <circle id="bubble2" cx="340" cy="140" r="8" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <circle id="bubble3" cx="310" cy="190" r="5" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <ellipse id="body" cx="190" cy="210" rx="110" ry="65" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="tail" d="M300 210 L360 155 L370 210 L360 265 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="fin-top" d="M150 148 Q190 100 240 145" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <path id="fin-side" d="M170 225 Q150 265 190 270 Q195 245 200 230 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <path id="fin-bottom" d="M200 270 Q220 300 250 280 Q240 262 220 258 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <circle id="eye-outer" cx="112" cy="192" r="22" fill="#fff" stroke="#222" strokeWidth="2" />
        <circle id="eye-pupil" cx="108" cy="190" r="12" fill="#333" stroke="#222" strokeWidth="1" />
        <circle cx="103" cy="185" r="4" fill="#fff" />
        <path id="mouth" d="M82 218 Q95 230 108 218" fill="none" stroke="#222" strokeWidth="2.5" strokeLinecap="round" />
        <path id="scale1" d="M170 175 Q195 165 210 180" fill="none" stroke="#aaa" strokeWidth="1.5" />
        <path id="scale2" d="M200 175 Q225 165 240 180" fill="none" stroke="#aaa" strokeWidth="1.5" />
        <path id="scale3" d="M165 200 Q190 190 205 205" fill="none" stroke="#aaa" strokeWidth="1.5" />
        <path id="scale4" d="M200 200 Q225 190 240 205" fill="none" stroke="#aaa" strokeWidth="1.5" />
        <path id="scale5" d="M230 200 Q255 190 270 205" fill="none" stroke="#aaa" strokeWidth="1.5" />
        <path id="scale6" d="M180 225 Q205 215 220 230" fill="none" stroke="#aaa" strokeWidth="1.5" />
        <path id="scale7" d="M220 225 Q245 215 260 230" fill="none" stroke="#aaa" strokeWidth="1.5" />
        <path id="seaweed1" d="M40 400 Q30 360 50 330 Q70 300 55 260 Q35 240 50 210" fill="none" stroke="#222" strokeWidth="3" />
        <ellipse id="leaf1" cx="50" cy="350" rx="18" ry="10" fill="#e8f5e9" stroke="#222" strokeWidth="1.5" transform="rotate(-20,50,350)" />
        <ellipse id="leaf2" cx="55" cy="295" rx="18" ry="10" fill="#e8f5e9" stroke="#222" strokeWidth="1.5" transform="rotate(30,55,295)" />
        <path id="seaweed2" d="M360 400 Q370 370 350 340 Q330 310 355 280" fill="none" stroke="#222" strokeWidth="3" />
        <ellipse id="leaf3" cx="350" cy="360" rx="18" ry="10" fill="#e8f5e9" stroke="#222" strokeWidth="1.5" transform="rotate(15,350,360)" />
      </svg>
    ),
  },
  {
    id: "rocket",
    title: "Space Rocket",
    emoji: "🚀",
    thumb: "#FFE4B3",
    svg: (
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <rect id="space" x="0" y="0" width="400" height="400" fill="#f5f0ff" stroke="none" />
        <circle id="star1" cx="30" cy="40" r="3" fill="#fff" stroke="#222" strokeWidth="1" />
        <circle id="star2" cx="80" cy="20" r="4" fill="#fff" stroke="#222" strokeWidth="1" />
        <circle id="star3" cx="360" cy="50" r="3" fill="#fff" stroke="#222" strokeWidth="1" />
        <circle id="star4" cx="330" cy="30" r="5" fill="#fff" stroke="#222" strokeWidth="1" />
        <circle id="star5" cx="20" cy="200" r="3" fill="#fff" stroke="#222" strokeWidth="1" />
        <circle id="star6" cx="370" cy="180" r="4" fill="#fff" stroke="#222" strokeWidth="1" />
        <circle id="star7" cx="50" cy="320" r="3" fill="#fff" stroke="#222" strokeWidth="1" />
        <circle id="star8" cx="350" cy="300" r="3" fill="#fff" stroke="#222" strokeWidth="1" />
        <circle id="planet" cx="340" cy="320" r="50" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <ellipse id="ring" cx="340" cy="320" rx="70" ry="18" fill="none" stroke="#222" strokeWidth="2.5" />
        <rect id="rocket-body" x="155" y="160" width="90" height="150" rx="15" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="nose" d="M155 175 Q200 60 245 175 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <circle id="window-outer" cx="200" cy="220" r="28" fill="#f0f8ff" stroke="#222" strokeWidth="2.5" />
        <circle id="window-inner" cx="200" cy="220" r="18" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <path id="fin-left" d="M155 280 L110 340 L155 330 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="fin-right" d="M245 280 L290 340 L245 330 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="flame1" d="M175 310 Q185 370 200 395 Q215 370 225 310 Z" fill="#fff" stroke="#222" strokeWidth="2" />
        <path id="flame2" d="M180 310 Q190 355 200 370 Q210 355 220 310 Z" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <rect id="stripe1" x="155" y="255" width="90" height="18" rx="3" fill="#f8f8f8" stroke="#222" strokeWidth="1.5" />
        <rect id="stripe2" x="155" y="278" width="90" height="12" rx="3" fill="#f8f8f8" stroke="#222" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "flower",
    title: "Sunflower",
    emoji: "🌻",
    thumb: "#FFF3B3",
    svg: (
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <rect id="ground" x="0" y="320" width="400" height="80" fill="#f0f8e8" stroke="#222" strokeWidth="2" />
        <rect id="stem" x="190" y="240" width="20" height="90" rx="8" fill="#f0f8e8" stroke="#222" strokeWidth="2" />
        <path id="leaf-left" d="M190 290 Q140 270 130 240 Q165 255 190 275 Z" fill="#e8f5e0" stroke="#222" strokeWidth="2" />
        <path id="leaf-right" d="M210 300 Q260 280 270 250 Q235 265 210 285 Z" fill="#e8f5e0" stroke="#222" strokeWidth="2" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
          <ellipse
            key={i}
            id={`petal-${i}`}
            cx={200 + Math.sin((angle * Math.PI) / 180) * 90}
            cy={200 - Math.cos((angle * Math.PI) / 180) * 90}
            rx="22"
            ry="38"
            fill="#fff8e8"
            stroke="#222"
            strokeWidth="2"
            transform={`rotate(${angle}, ${200 + Math.sin((angle * Math.PI) / 180) * 90}, ${200 - Math.cos((angle * Math.PI) / 180) * 90})`}
          />
        ))}
        <circle id="center-outer" cx="200" cy="200" r="62" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <circle id="center-inner" cx="200" cy="200" r="45" fill="#f0e8d8" stroke="#222" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle
            key={i}
            id={`seed-${i}`}
            cx={200 + Math.sin((i * 45 * Math.PI) / 180) * 25}
            cy={200 - Math.cos((i * 45 * Math.PI) / 180) * 25}
            r="6"
            fill="#d8c0a0"
            stroke="#222"
            strokeWidth="1"
          />
        ))}
        <circle id="seed-center" cx="200" cy="200" r="7" fill="#d8c0a0" stroke="#222" strokeWidth="1.5" />
        <circle id="bug" cx="80" cy="340" r="10" fill="#fff" stroke="#222" strokeWidth="1.5" />
        <circle cx="80" cy="340" r="4" fill="#333" />
        <line x1="70" y1="333" x2="60" y2="325" stroke="#222" strokeWidth="1.5" />
        <line x1="90" y1="333" x2="100" y2="325" stroke="#222" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "dinosaur",
    title: "Baby Dino",
    emoji: "🦕",
    thumb: "#D4FFB3",
    svg: (
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <rect id="bg" x="0" y="0" width="400" height="400" fill="#f5fff0" stroke="none" />
        <ellipse id="hill1" cx="100" cy="370" rx="130" ry="60" fill="#e8f5e0" stroke="#222" strokeWidth="1.5" />
        <ellipse id="hill2" cx="320" cy="380" rx="120" ry="55" fill="#e8f5e0" stroke="#222" strokeWidth="1.5" />
        <path id="tail" d="M300 260 Q360 230 380 200 Q370 195 350 200 Q340 220 300 250 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <ellipse id="body" cx="210" cy="255" rx="110" ry="80" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <path id="spine1" d="M130 195 Q140 165 152 195" fill="#f0ffe0" stroke="#222" strokeWidth="2" />
        <path id="spine2" d="M155 183 Q168 150 180 183" fill="#f0ffe0" stroke="#222" strokeWidth="2" />
        <path id="spine3" d="M185 180 Q198 145 210 180" fill="#f0ffe0" stroke="#222" strokeWidth="2" />
        <path id="spine4" d="M215 182 Q228 150 240 182" fill="#f0ffe0" stroke="#222" strokeWidth="2" />
        <path id="neck" d="M130 200 Q110 160 115 120 Q140 115 155 130 Q148 165 148 200 Z" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <ellipse id="head" cx="120" cy="105" rx="45" ry="35" fill="#f8f8f8" stroke="#222" strokeWidth="2.5" />
        <circle id="eye" cx="102" cy="95" r="14" fill="#fff" stroke="#222" strokeWidth="2" />
        <circle cx="98" cy="93" r="7" fill="#333" />
        <circle cx="95" cy="90" r="2.5" fill="#fff" />
        <circle id="nostril" cx="82" cy="108" r="4" fill="#ddd" stroke="#222" strokeWidth="1.5" />
        <path id="smile" d="M85 115 Q105 128 125 115" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" />
        <rect id="leg-fl" x="135" y="315" width="35" height="60" rx="12" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <rect id="leg-fr" x="195" y="320" width="35" height="60" rx="12" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <rect id="leg-bl" x="255" y="315" width="35" height="55" rx="12" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <rect id="leg-br" x="295" y="318" width="30" height="55" rx="12" fill="#f8f8f8" stroke="#222" strokeWidth="2" />
        <circle id="toes-fl" cx="152" cy="373" r="8" fill="#f0f0f0" stroke="#222" strokeWidth="1.5" />
        <circle id="toes-fr" cx="212" cy="378" r="8" fill="#f0f0f0" stroke="#222" strokeWidth="1.5" />
        <circle id="spot1" cx="200" cy="235" r="15" fill="#eee" stroke="#222" strokeWidth="1.5" />
        <circle id="spot2" cx="240" cy="265" r="12" fill="#eee" stroke="#222" strokeWidth="1.5" />
        <circle id="spot3" cx="175" cy="268" r="10" fill="#eee" stroke="#222" strokeWidth="1.5" />
      </svg>
    ),
  },
];

// ── Color Palette ────────────────────────────────────────────────────────────
const PALETTE = [
  // Pastel
  "#FFB3BA", "#FFDFBA", "#FFFFBA", "#BAFFC9", "#BAE1FF", "#E8BAFF", "#FFB3F0", "#B3FFF0",
  // Bright
  "#FF4444", "#FF8C00", "#FFD700", "#00CC44", "#0088FF", "#AA00FF", "#FF0099", "#00DDCC",
  // Standard
  "#8B0000", "#D2691E", "#DAA520", "#228B22", "#1E3A8A", "#4B0082", "#800000", "#008B8B",
  // Darks
  "#2C2C2C", "#555555", "#888888", "#AAAAAA", "#CCCCCC", "#FFFFFF",
  // Extra fun
  "#FF69B4", "#7CFC00", "#00CED1", "#FF6347", "#9370DB", "#20B2AA",
];

// ── Sound ────────────────────────────────────────────────────────────────────
function playPop() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.setValueAtTime(440, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.08);
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    o.start(ctx.currentTime);
    o.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function ColoringApp() {
  const [screen, setScreen] = useState("home");
  const [activePage, setActivePage] = useState(null);
  const [selectedColor, setSelectedColor] = useState("#FF4444");
  const [fills, setFills] = useState({});
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [zoom, setZoom] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [hoverId, setHoverId] = useState(null);
  const [saved, setSaved] = useState(false);
  const svgContainerRef = useRef(null);

  // Apply fill colours to SVG elements
  useEffect(() => {
    if (screen !== "color" || !svgContainerRef.current) return;
    const svg = svgContainerRef.current.querySelector("svg");
    if (!svg) return;
    Object.entries(fills).forEach(([id, color]) => {
      const el = svg.getElementById(id);
      if (el) el.style.fill = color;
    });
  }, [fills, screen, activePage]);

  // Attach click / hover handlers
  useEffect(() => {
    if (screen !== "color" || !svgContainerRef.current) return;
    const svg = svgContainerRef.current.querySelector("svg");
    if (!svg) return;

    const handle = (e) => {
      const target = e.target.closest("[id]");
      if (!target || target.tagName === "svg") return;
      const id = target.id;
      if (!id) return;
      const prev = fills[id] || target.getAttribute("fill") || "#f8f8f8";
      const next = selectedColor;
      if (prev === next) return;
      const newHist = history.slice(0, histIdx + 1);
      newHist.push({ id, prevColor: prev, nextColor: next });
      setHistory(newHist);
      setHistIdx(newHist.length - 1);
      setFills((f) => ({ ...f, [id]: next }));
      playPop();
    };

    const handleHover = (e) => {
      const target = e.target.closest("[id]");
      if (target && target.id && target.tagName !== "svg") setHoverId(target.id);
      else setHoverId(null);
    };
    const handleLeave = () => setHoverId(null);

    svg.addEventListener("click", handle);
    svg.addEventListener("mouseover", handleHover);
    svg.addEventListener("mouseleave", handleLeave);
    return () => {
      svg.removeEventListener("click", handle);
      svg.removeEventListener("mouseover", handleHover);
      svg.removeEventListener("mouseleave", handleLeave);
    };
  }, [screen, selectedColor, fills, history, histIdx]);

  // Hover highlight
  useEffect(() => {
    if (screen !== "color" || !svgContainerRef.current) return;
    const svg = svgContainerRef.current.querySelector("svg");
    if (!svg) return;
    svg.querySelectorAll("[id]").forEach((el) => {
      el.style.filter = "";
      el.style.opacity = "";
    });
    if (hoverId) {
      const el = svg.getElementById(hoverId);
      if (el) {
        el.style.filter = "brightness(0.88)";
        el.style.cursor = "pointer";
      }
    }
  }, [hoverId, screen]);

  const undo = () => {
    if (histIdx < 0) return;
    const { id, prevColor } = history[histIdx];
    setFills((f) => ({ ...f, [id]: prevColor }));
    setHistIdx((i) => i - 1);
  };

  const redo = () => {
    if (histIdx >= history.length - 1) return;
    const { id, nextColor } = history[histIdx + 1];
    setFills((f) => ({ ...f, [id]: nextColor }));
    setHistIdx((i) => i + 1);
  };

  const reset = () => {
    if (!svgContainerRef.current) return;
    const svg = svgContainerRef.current.querySelector("svg");
    if (svg) svg.querySelectorAll("[id]").forEach((el) => { el.style.fill = ""; });
    setFills({});
    setHistory([]);
    setHistIdx(-1);
  };

  const saveImage = () => {
    if (!svgContainerRef.current) return;
    const svg = svgContainerRef.current.querySelector("svg");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, 800, 800);
      ctx.drawImage(img, 0, 0, 800, 800);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${activePage.title.replace(/\s+/g, "_")}_colored.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    };
    img.src = url;
  };

  const openPage = (page) => {
    setActivePage(page);
    setFills({});
    setHistory([]);
    setHistIdx(-1);
    setZoom(1);
    setScreen("color");
  };

  const bg = darkMode ? "#1a1a2e" : "#fff8f0";
  const cardBg = darkMode ? "#16213e" : "#ffffff";
  const text = darkMode ? "#f0e6ff" : "#2d1b69";
  const accent = "#ff6b9d";

  // ── HOME SCREEN ──────────────────────────────────────────────────────────
  if (screen === "home") return (
    <div style={{
      minHeight: "100vh",
      background: darkMode
        ? "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)"
        : "linear-gradient(135deg,#fff0f8,#f0f8ff,#f8fff0)",
      fontFamily: "'Nunito', 'Comic Sans MS', sans-serif",
    }}>
      <style>{`
        .page-card { transition: transform .2s, box-shadow .2s; cursor: pointer; }
        .page-card:hover { transform: translateY(-8px) scale(1.03); box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important; }
        .page-card:active { transform: scale(0.97); }
        .tool-btn { transition: all .15s; }
        .tool-btn:hover { transform: scale(1.08); filter: brightness(1.1); }
        .tool-btn:active { transform: scale(0.93); }
        .swatch { transition: transform .15s, box-shadow .15s; cursor: pointer; border-radius: 50%; }
        .swatch:hover { transform: scale(1.3); z-index: 10; }
        svg [id]:hover { cursor: pointer; }
      `}</style>

      {/* Header */}
      <div style={{
        background: darkMode
          ? "linear-gradient(90deg,#4a1080,#0f3460)"
          : "linear-gradient(90deg,#ff6b9d,#ff8c42,#ffd93d,#6bcb77,#4d96ff)",
        padding: "24px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
      }}>
        <div>
          <div style={{
            fontFamily: "'Bubblegum Sans', sans-serif",
            fontSize: "clamp(1.8rem,4vw,2.8rem)",
            color: "#fff",
            textShadow: "2px 3px 0 rgba(0,0,0,0.2)",
            letterSpacing: 1,
          }}>
            🎨 ColorBurst
          </div>
          <div style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.9rem", marginTop: 2 }}>
            The magical online coloring studio
          </div>
        </div>
        <button onClick={() => setDarkMode((d) => !d)} style={{
          background: "rgba(255,255,255,0.2)",
          border: "2px solid rgba(255,255,255,0.5)",
          borderRadius: 50,
          padding: "8px 18px",
          color: "#fff",
          cursor: "pointer",
          fontSize: "1rem",
          fontFamily: "inherit",
          backdropFilter: "blur(10px)",
        }}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "48px 20px 24px", color: text }}>
        <div style={{ fontFamily: "'Bubblegum Sans', sans-serif", fontSize: "clamp(1.4rem,3vw,2rem)", marginBottom: 8 }}>
          Pick a picture and start coloring! ✨
        </div>
        <div style={{ fontSize: "1rem", opacity: 0.7 }}>
          Click any region to fill it with your chosen color
        </div>
      </div>

      {/* Gallery Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
        gap: 24,
        padding: "0 32px 48px",
        maxWidth: 1200,
        margin: "0 auto",
      }}>
        {PAGES.map((page) => (
          <div key={page.id} className="page-card" onClick={() => openPage(page)} style={{
            background: cardBg,
            borderRadius: 24,
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
            overflow: "hidden",
            border: `2px solid ${darkMode ? "#2a2a5e" : "#f0e0ff"}`,
          }}>
            <div style={{
              background: page.thumb + "55",
              height: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
              borderBottom: `2px solid ${darkMode ? "#2a2a5e" : "#f0e0ff"}`,
            }}>
              <div style={{ width: "100%", height: "100%", pointerEvents: "none" }}>
                {page.svg}
              </div>
            </div>
            <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: "1.8rem" }}>{page.emoji}</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: "1.1rem", color: text }}>{page.title}</div>
                <div style={{ fontSize: "0.8rem", color: accent, fontWeight: 600 }}>Tap to color →</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", paddingBottom: 24, color: text, opacity: 0.5, fontSize: "0.8rem" }}>
        Made with ❤️ · ColorBurst Studio
      </div>
    </div>
  );

  // ── COLORING SCREEN ───────────────────────────────────────────────────────
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      background: darkMode ? "#0f0f23" : "#f8f4ff",
      fontFamily: "'Nunito','Comic Sans MS',sans-serif",
      overflow: "hidden",
    }}>
      <style>{`
        .tool-btn { transition: all .15s; }
        .tool-btn:hover { transform: scale(1.08); filter: brightness(1.1); }
        .tool-btn:active { transform: scale(0.93); }
        .swatch { transition: transform .15s, box-shadow .15s; cursor: pointer; border-radius: 50%; }
        .swatch:hover { transform: scale(1.3); z-index: 10; }
        svg [id]:hover { cursor: pointer; }
      `}</style>

      {/* Top Bar */}
      <div style={{
        background: darkMode
          ? "linear-gradient(90deg,#1a1a3e,#0f3460)"
          : "linear-gradient(90deg,#ff6b9d,#ff8c42)",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
        flexShrink: 0,
        flexWrap: "wrap",
      }}>
        <button onClick={() => setScreen("home")} className="tool-btn" style={{
          background: "rgba(255,255,255,0.2)",
          border: "2px solid rgba(255,255,255,0.5)",
          borderRadius: 12,
          padding: "6px 14px",
          color: "#fff",
          cursor: "pointer",
          fontSize: "0.85rem",
          fontWeight: 700,
          fontFamily: "inherit",
        }}>
          ← Gallery
        </button>

        <div style={{
          fontFamily: "'Bubblegum Sans',sans-serif",
          color: "#fff",
          fontSize: "1.2rem",
          textShadow: "1px 2px 0 rgba(0,0,0,0.2)",
          flex: 1,
        }}>
          {activePage.emoji} {activePage.title}
        </div>

        {/* Zoom */}
        <button className="tool-btn" onClick={() => setZoom((z) => Math.min(z + 0.25, 3))} style={{
          background: "rgba(255,255,255,0.2)", border: "2px solid rgba(255,255,255,0.4)",
          borderRadius: 10, width: 36, height: 36, color: "#fff", cursor: "pointer", fontSize: "1.2rem",
        }}>+</button>
        <span style={{ color: "#fff", fontSize: "0.85rem", minWidth: 36, textAlign: "center" }}>
          {Math.round(zoom * 100)}%
        </span>
        <button className="tool-btn" onClick={() => setZoom((z) => Math.max(z - 0.25, 0.5))} style={{
          background: "rgba(255,255,255,0.2)", border: "2px solid rgba(255,255,255,0.4)",
          borderRadius: 10, width: 36, height: 36, color: "#fff", cursor: "pointer", fontSize: "1.2rem",
        }}>−</button>

        {/* Actions */}
        {[
          { label: "↩ Undo", fn: undo, disabled: histIdx < 0 },
          { label: "↪ Redo", fn: redo, disabled: histIdx >= history.length - 1 },
          { label: "↺ Reset", fn: reset, disabled: false },
          { label: saved ? "✓ Saved!" : "⬇ Save", fn: saveImage, disabled: false },
        ].map((b) => (
          <button key={b.label} className="tool-btn" onClick={b.fn} disabled={b.disabled} style={{
            background: b.label.includes("Save") ? (saved ? "#22c55e" : "#fff") : "rgba(255,255,255,0.2)",
            border: `2px solid ${b.label.includes("Save") ? "transparent" : "rgba(255,255,255,0.4)"}`,
            borderRadius: 10,
            padding: "6px 12px",
            color: b.label.includes("Save") ? (saved ? "#fff" : "#ff6b9d") : "#fff",
            cursor: b.disabled ? "not-allowed" : "pointer",
            fontSize: "0.8rem",
            fontWeight: 700,
            fontFamily: "inherit",
            opacity: b.disabled ? 0.4 : 1,
          }}>
            {b.label}
          </button>
        ))}

        <button onClick={() => setDarkMode((d) => !d)} style={{
          background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 10,
          padding: "6px 10px", color: "#fff", cursor: "pointer", fontSize: "1rem",
        }}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      {/* Main Area */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden", minHeight: 0 }}>
        {/* Canvas */}
        <div style={{
          flex: 1,
          overflow: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: darkMode
            ? "radial-gradient(circle, #1a1a3e 0%, #0a0a1a 100%)"
            : "radial-gradient(circle, #fff8ff 0%, #f0e8ff 100%)",
        }}>
          <div ref={svgContainerRef} style={{
            width: `min(${zoom * 480}px, ${zoom * 90}vmin)`,
            height: `min(${zoom * 480}px, ${zoom * 90}vmin)`,
            minWidth: `${zoom * 300}px`,
            minHeight: `${zoom * 300}px`,
            background: "#fff",
            borderRadius: 20,
            boxShadow: "0 12px 50px rgba(0,0,0,0.25)",
            transition: "width .2s, height .2s",
            overflow: "visible",
            cursor: "crosshair",
          }}>
            {activePage.svg}
          </div>
        </div>

        {/* Color Sidebar (desktop) */}
        <div style={{
          width: 90,
          background: darkMode ? "#16213e" : "#fff",
          borderLeft: `2px solid ${darkMode ? "#2a2a5e" : "#f0e0ff"}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "12px 8px",
          gap: 6,
          overflowY: "auto",
          flexShrink: 0,
        }}>
          <div style={{
            fontSize: "0.65rem", fontWeight: 700,
            color: darkMode ? "#aaa" : "#999",
            textTransform: "uppercase", letterSpacing: 1, marginBottom: 4,
          }}>Colors</div>
          <div style={{
            width: 52, height: 52, borderRadius: 14, background: selectedColor,
            border: "3px solid #fff",
            boxShadow: `0 0 0 3px ${selectedColor}55, 0 4px 12px rgba(0,0,0,0.2)`,
            marginBottom: 8, flexShrink: 0,
          }} />
          {PALETTE.map((c) => (
            <div key={c} className="swatch" onClick={() => setSelectedColor(c)} style={{
              width: c === selectedColor ? 40 : 34,
              height: c === selectedColor ? 40 : 34,
              background: c,
              flexShrink: 0,
              border: c === selectedColor ? "3px solid #333" : "2px solid rgba(0,0,0,0.1)",
              boxShadow: c === selectedColor
                ? `0 0 0 2px #fff, 0 0 0 4px ${c}`
                : "0 2px 4px rgba(0,0,0,0.1)",
            }} />
          ))}
        </div>
      </div>

      {/* Bottom Palette (mobile) */}
      <div style={{
        background: darkMode ? "#16213e" : "#fff",
        borderTop: `2px solid ${darkMode ? "#2a2a5e" : "#f0e0ff"}`,
        padding: "8px 10px",
        display: "flex",
        alignItems: "center",
        gap: 6,
        overflowX: "auto",
        flexShrink: 0,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10, background: selectedColor,
          border: "3px solid #fff",
          boxShadow: `0 0 0 2px ${selectedColor}88`,
          flexShrink: 0,
        }} />
        <div style={{ width: 1, height: 30, background: darkMode ? "#333" : "#eee", flexShrink: 0 }} />
        {PALETTE.map((c) => (
          <div key={c} className="swatch" onClick={() => setSelectedColor(c)} style={{
            width: c === selectedColor ? 36 : 28,
            height: c === selectedColor ? 36 : 28,
            flexShrink: 0,
            background: c,
            border: c === selectedColor ? "3px solid #333" : "2px solid rgba(0,0,0,0.1)",
            boxShadow: c === selectedColor ? `0 0 0 2px #fff, 0 0 0 4px ${c}` : "none",
          }} />
        ))}
      </div>
    </div>
  );
}
