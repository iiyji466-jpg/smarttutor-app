import { useEffect, useRef } from 'react';

/* ══════════════════════════════════════
   NEURAL BACKGROUND CANVAS
══════════════════════════════════════ */
export function NeuralBg() {
  const ref = useRef(null), raf = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); let W, H;
    const resize = () => { W = c.width = c.offsetWidth; H = c.height = c.offsetHeight; };
    resize(); window.addEventListener('resize', resize);
    const N = 35;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * 1400, y: Math.random() * 900,
      vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28,
      p: Math.random() * Math.PI * 2, t: Math.floor(Math.random() * 3)
    }));
    const cl = ['#3B82F6', '#8B5CF6', '#06B6D4'];
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => { p.x += p.vx; p.y += p.vy; p.p += .013; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; });
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) { ctx.strokeStyle = `rgba(59,130,246,${(1 - d / 120) * .1})`; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
      }
      pts.forEach(p => { const pl = .5 + .5 * Math.sin(p.p); ctx.beginPath(); ctx.arc(p.x, p.y, 1 + pl * .7, 0, Math.PI * 2); ctx.fillStyle = cl[p.t]; ctx.globalAlpha = .3 + .3 * pl; ctx.fill(); ctx.globalAlpha = 1; });
      raf.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(raf.current); };
  }, []);
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: .28 }} />;
}

/* ══════════════════════════════════════
   AI ORB
══════════════════════════════════════ */
export function Orb({ state = 'idle', size = 40 }) {
  const clr = { idle: '#3B82F6', thinking: '#8B5CF6', speaking: '#06B6D4', listening: '#10B981' }[state] || '#3B82F6';
  const anim = state === 'thinking' ? 'orbSpin 1.6s linear infinite' : state === 'speaking' ? 'orbSpeak 1s ease infinite' : 'orbFloat 3.5s ease-in-out infinite';
  return (
    <div style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}>
      <div style={{ position: 'absolute', inset: -5, borderRadius: '50%', background: `${clr}14`, animation: 'orbPing 2.2s ease-out infinite' }} />
      <div style={{ width: size, height: size, borderRadius: '50%', background: `radial-gradient(circle at 32% 30%, ${clr}ee, ${clr}55)`, boxShadow: `0 0 ${size * .5}px ${clr}55`, animation: anim, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: size * .3, height: size * .3, borderRadius: '50%', background: 'rgba(255,255,255,.9)' }} />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   WAVE BARS (voice animation)
══════════════════════════════════════ */
export function Wave({ active, color = '#10B981' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, height: 18 }}>
      {[0, 1, 2, 3, 4].map(i => (
        <div key={i} style={{ width: 3, borderRadius: 99, background: color, height: active ? `${8 + i * 2}px` : '3px', animation: active ? `waveBar ${.4 + i * .1}s ease-in-out infinite alternate` : 'none', animationDelay: `${i * .08}s`, transition: 'height .2s' }} />
      ))}
    </div>
  );
}

/* ══════════════════════════════════════
   TOGGLE SWITCH
══════════════════════════════════════ */
export function Toggle({ on, onChange }) {
  return (
    <div onClick={() => onChange(!on)} style={{ width: 42, height: 23, borderRadius: 99, background: on ? 'linear-gradient(90deg,#3B82F6,#8B5CF6)' : '#1a2640', cursor: 'pointer', position: 'relative', transition: 'background .25s', flexShrink: 0 }}>
      <div style={{ width: 17, height: 17, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: on ? 22 : 3, transition: 'left .25s' }} />
    </div>
  );
}

/* ══════════════════════════════════════
   SVG ICON SYSTEM
══════════════════════════════════════ */
export function Ic({ n, s = 18, c = 'currentColor', w = 1.7 }) {
  const st = { width: s, height: s, display: 'block', flexShrink: 0 };
  const p = { fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    home: <><path {...p} d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" /><path {...p} d="M9 21V12h6v9" /></>,
    book: <><path {...p} d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path {...p} d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /><path {...p} d="M9 7h6M9 11h4" /></>,
    explore: <><circle {...p} cx="12" cy="12" r="9" /><path {...p} d="M14.83 9.17l-2.83 5.66-5.66 2.83 2.83-5.66z" /></>,
    progress: <polyline {...p} points="22 12 18 12 15 21 9 3 6 12 2 12" />,
    profile: <><path {...p} d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle {...p} cx="12" cy="7" r="4" /></>,
    search: <><circle {...p} cx="11" cy="11" r="8" /><line {...p} x1="21" y1="21" x2="16.65" y2="16.65" /></>,
    brain: <><path {...p} d="M9.5 2A2.5 2.5 0 007 4.5c0 .17.01.34.04.5A3.5 3.5 0 004 8.5a3.5 3.5 0 002.5 3.35V20h3v-5h1v5h3V11.85A3.5 3.5 0 0016 8.5a3.5 3.5 0 00-3.04-3.46A2.5 2.5 0 0010.5 2h-1z" /></>,
    target: <><circle {...p} cx="12" cy="12" r="10" /><circle {...p} cx="12" cy="12" r="6" /><circle {...p} cx="12" cy="12" r="2" /></>,
    flame: <path {...p} d="M12 2s4 4.5 4 9a4 4 0 01-8 0c0-2.5 1.5-4.5 1.5-4.5S7 9 7 12a5 5 0 0010 0c0-6-5-10-5-10z" />,
    star: <polygon {...p} points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
    trophy: <><path {...p} d="M6 2h12l-1 7a5 5 0 01-10 0L6 2z" /><path {...p} d="M6 2H2v4a4 4 0 004 4M18 2h4v4a4 4 0 01-4 4M12 15v4M8 21h8" /></>,
    code: <><polyline {...p} points="16 18 22 12 16 6" /><polyline {...p} points="8 6 2 12 8 18" /></>,
    math: <><line {...p} x1="12" y1="5" x2="12" y2="19" /><line {...p} x1="5" y1="12" x2="19" y2="12" /></>,
    ai: <><path {...p} d="M12 2a3 3 0 013 3v1a3 3 0 01-6 0V5a3 3 0 013-3z" /><path {...p} d="M19 9a3 3 0 010 6h-1a3 3 0 010-6h1z" /><path {...p} d="M5 9H4a3 3 0 000 6h1a3 3 0 000-6z" /><path {...p} d="M12 19a3 3 0 013 3H9a3 3 0 013-3z" /></>,
    mic: <><path {...p} d="M12 2a3 3 0 013 3v7a3 3 0 01-6 0V5a3 3 0 013-3z" /><path {...p} d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" /></>,
    send: <><line {...p} x1="22" y1="2" x2="11" y2="13" /><polygon {...p} points="22 2 15 22 11 13 2 9 22 2" /></>,
    save: <><path {...p} d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" /><polyline {...p} points="17 21 17 13 7 13 7 21" /><polyline {...p} points="7 3 7 8 15 8" /></>,
    clock: <><circle {...p} cx="12" cy="12" r="10" /><polyline {...p} points="12 6 12 12 16 14" /></>,
    bolt: <polygon {...p} points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
    check: <polyline {...p} points="20 6 9 17 4 12" />,
    x: <><line {...p} x1="18" y1="6" x2="6" y2="18" /><line {...p} x1="6" y1="6" x2="18" y2="18" /></>,
    trash: <><polyline {...p} points="3 6 5 6 21 6" /><path {...p} d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" /></>,
    folder: <path {...p} d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />,
    plus: <><line {...p} x1="12" y1="5" x2="12" y2="19" /><line {...p} x1="5" y1="12" x2="19" y2="12" /></>,
    settings: <><circle {...p} cx="12" cy="12" r="3" /><path {...p} d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06-.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" /></>,
    bell: <><path {...p} d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path {...p} d="M13.73 21a2 2 0 01-3.46 0" /></>,
    globe: <><circle {...p} cx="12" cy="12" r="10" /><line {...p} x1="2" y1="12" x2="22" y2="12" /><path {...p} d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10A15.3 15.3 0 018 12a15.3 15.3 0 014-10z" /></>,
    logout: <><path {...p} d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline {...p} points="16 17 21 12 16 7" /><line {...p} x1="21" y1="12" x2="9" y2="12" /></>,
    map: <><polygon {...p} points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line {...p} x1="8" y1="2" x2="8" y2="18" /><line {...p} x1="16" y1="6" x2="16" y2="22" /></>,
    quiz: <><circle {...p} cx="12" cy="12" r="10" /><path {...p} d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" /><line {...p} x1="12" y1="17" x2="12.01" y2="17" /></>,
    idea: <><line {...p} x1="12" y1="2" x2="12" y2="6" /><circle {...p} cx="12" cy="12" r="4" /><path {...p} d="M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></>,
    credit: <><rect {...p} x="1" y="4" width="22" height="16" rx="2" /><line {...p} x1="1" y1="10" x2="23" y2="10" /></>,
    edit: <><path {...p} d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path {...p} d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4z" /></>,
    chart: <><polyline {...p} points="18 20 18 10" /><polyline {...p} points="12 20 12 4" /><polyline {...p} points="6 20 6 14" /></>,
    science: <><circle {...p} cx="12" cy="12" r="3" /><path {...p} d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" /></>,
    language: <><circle {...p} cx="12" cy="12" r="10" /><line {...p} x1="2" y1="12" x2="22" y2="12" /><path {...p} d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10A15.3 15.3 0 018 12a15.3 15.3 0 014-10z" /></>,
    design: <><circle {...p} cx="13.5" cy="6.5" r="2.5" /><circle {...p} cx="6.5" cy="13.5" r="2.5" /><circle {...p} cx="17.5" cy="17.5" r="2.5" /></>,
    dna: <><path {...p} d="M7 3s4 3 4 9-4 9-4 9" /><path {...p} d="M17 3s-4 3-4 9 4 9 4 9" /><path {...p} d="M5 6.5h14M5 17.5h14M4 12h16" /></>,
    award: <><circle {...p} cx="12" cy="8" r="6" /><path {...p} d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></>,
    chevR: <polyline {...p} points="9 18 15 12 9 6" />,
    chevD: <polyline {...p} points="6 9 12 15 18 9" />,
    shield: <path {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    refresh: <><polyline {...p} points="23 4 23 10 17 10" /><path {...p} d="M20.49 15a9 9 0 11-2.12-9.36L23 10" /></>,
    eye: <><path {...p} d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle {...p} cx="12" cy="12" r="3" /></>,
    road: <><path {...p} d="M12 22V2M4 6l8-4 8 4M4 18l8 4 8-4" /></>,
    mail: <><path {...p} d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline {...p} points="22,6 12,13 2,6" /></>,
    lock: <><rect {...p} x="3" y="11" width="18" height="11" rx="2" /><path {...p} d="M7 11V7a5 5 0 0110 0v4" /></>,
    camera: <><path {...p} d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle {...p} cx="12" cy="13" r="4" /></>,
  };
  return <svg style={st} viewBox="0 0 24 24">{icons[n] || <circle cx="12" cy="12" r="8" fill="none" stroke={c} strokeWidth={w} />}</svg>;
}
