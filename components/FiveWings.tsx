'use client';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { WINGS } from '@/lib/data';

const mod = (a: number, n: number) => ((a % n) + n) % n;
const infPt = (t: number) => {
  const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s;
  return { x: 500 + (470 * c) / d, y: 210 + (470 * 1.18 * s * c) / d };
};
const INF_D = Array.from({ length: 241 }, (_, i) => {
  const p = infPt((i / 240) * Math.PI * 2);
  return (i ? 'L' : 'M') + p.x.toFixed(1) + ',' + p.y.toFixed(1);
}).join('') + 'Z';
const NODE_T = [0.8, 1.2, 1.6, 0, 0.4].map((k) => k * Math.PI);
const RING_TICKS = Array.from({ length: 72 }, (_, i) => {
  const t = (i * 5 * Math.PI) / 180,
    r1 = i % 18 === 0 ? 44.2 : i % 6 === 0 ? 45.6 : 46.4,
    r2 = 47.4;
  return `M${(50 + r1 * Math.sin(t)).toFixed(2)},${(50 - r1 * Math.cos(t)).toFixed(2)}L${(50 + r2 * Math.sin(t)).toFixed(2)},${(50 - r2 * Math.cos(t)).toFixed(2)}`;
}).join('');
const TOWERS = [
  { pos: '18% 88%', cap: 'Garden level', alt: 'Landscaped gardens at the foot of the DSR Infinity towers' },
  { pos: '52% 95%', cap: 'Podium pool', alt: 'Podium infinity pool below the DSR Infinity towers' },
  { pos: '50% 42%', cap: 'Towers at dusk', alt: 'DSR Infinity towers lit at dusk, Kondapur' },
  { pos: '50% 0%', cap: 'Tower crowns', alt: 'DSR Infinity tower crowns against the night sky' },
  { pos: '88% 12%', cap: 'Sky decks', alt: 'Sky decks on the upper floors of DSR Infinity' },
];
const DUR = 6500;
const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function FiveWings() {
  const [rot, setRot] = useState(0);
  const idx = mod(rot, 5), el = WINGS[idx];
  const rotRef = useRef(0), last = useRef(-1e9);
  const prog = useRef<SVGPathElement>(null),
    glow = useRef<SVGPathElement>(null),
    dot = useRef<SVGCircleElement>(null),
    halo = useRef<SVGCircleElement>(null),
    timer = useRef<SVGCircleElement>(null);
  rotRef.current = rot;

  const go = (i: number) => {
    last.current = performance.now();
    setRot((r) => {
      let d = mod(i - mod(r, 5), 5);
      if (d > 2) d -= 5;
      return r + d;
    });
  };
  const step = (d: number) => {
    last.current = performance.now();
    setRot((r) => r + d);
  };

  useEffect(() => {
    const TAU = Math.PI * 2;
    let cur = NODE_T[0],
      raf = 0,
      since = performance.now(),
      lastRot = rotRef.current;
    const loop = (ms: number) => {
      const tgt = NODE_T[mod(rotRef.current, 5)],
        d = mod(tgt - cur + Math.PI, TAU) - Math.PI;
      if (Math.abs(d) > 0.0005) cur += d * 0.045;
      else cur = tgt;
      const p = infPt(cur);
      dot.current?.setAttribute('cx', p.x.toFixed(1));
      dot.current?.setAttribute('cy', p.y.toFixed(1));
      halo.current?.setAttribute('cx', p.x.toFixed(1));
      halo.current?.setAttribute('cy', p.y.toFixed(1));
      halo.current?.setAttribute('r', (14 + Math.sin(ms / 400) * 4).toFixed(1));
      let s = '';
      for (let k = 0; k <= 60; k++) {
        const q = infPt(cur - 1.1 * (1 - k / 60) * Math.sign(d || 1));
        s += (k ? 'L' : 'M') + q.x.toFixed(1) + ',' + q.y.toFixed(1);
      }
      prog.current?.setAttribute('d', s);
      glow.current?.setAttribute('d', s);
      const now = performance.now();
      if (lastRot !== rotRef.current) {
        lastRot = rotRef.current;
        since = now;
      }
      const auto = now - last.current > 10000,
        pg = auto ? Math.min(1, (now - since) / DUR) : 0;
      timer.current?.setAttribute('stroke-dashoffset', (301.6 * (1 - pg)).toFixed(2));
      if (auto && pg >= 1) {
        since = now;
        setRot((r) => r + 1);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="wings"
      aria-labelledby="wings-title"
      className="relative overflow-hidden bg-merlot px-4 py-12 text-foam sm:px-8 lg:px-12 xl:px-16 2xl:px-20 lg:py-24 w-full"
    >
      <Script src="/assets/js/element-stage.js" strategy="lazyOnload" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_48%,rgba(181,163,145,.14)_0%,rgba(52,13,26,0)_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[.07] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Header */}
      <div className="relative flex flex-wrap items-end justify-between gap-5 px-1">
        <div className="flex flex-col gap-2.5 sm:gap-4">
          <p className="eyebrow text-latte">Pancha Bhoota · The five elements</p>
          <h2
            id="wings-title"
            className="h-display text-[clamp(30px,4.6vw,72px)] leading-[1.0]"
          >
            Five Elements Clubhouse,<br />
            one <em className="italic text-latte">infinite</em> path.
          </h2>
        </div>
        <p className="max-w-[42ch] text-xs sm:text-sm leading-relaxed text-foam/80">
          Each element — Earth, Water, Fire, Space and Air — shapes a wing of the 70,000 sq.ft. clubhouse at the foot of the towers. Select an element to explore.
        </p>
      </div>

      {/* Mobile Element Quick Selector Bar (Horizontal scrollable for easy touch access) */}
      <div className="relative mt-6 flex sm:hidden gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-none">
        {WINGS.map((w, i) => {
          const on = i === idx;
          return (
            <button
              key={w.key}
              type="button"
              onClick={() => go(i)}
              className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs uppercase tracking-[.14em] whitespace-nowrap transition-colors border ${
                on
                  ? 'bg-foam text-merlot border-foam font-medium'
                  : 'bg-merlot-deep/60 text-foam/80 border-foam/20 hover:border-foam/50'
              }`}
            >
              <span className="opacity-60 text-[10px]">0{i + 1}</span>
              <span>{w.label}</span>
            </button>
          );
        })}
      </div>

      {/* Infinity Path Visualization */}
      <div className="relative mx-auto mt-6 sm:mt-10 aspect-[1000/420] w-full max-w-[1320px]">
        <svg
          viewBox="0 0 1000 420"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden
        >
          <defs>
            <linearGradient id="infGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#B5A391" stopOpacity=".15" />
              <stop offset=".5" stopColor="#E9DCCB" stopOpacity=".45" />
              <stop offset="1" stopColor="#B5A391" stopOpacity=".15" />
            </linearGradient>
            <filter id="infBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          <path d={INF_D} fill="none" stroke="url(#infGrad)" strokeWidth={1.1} />
          <path
            d={INF_D}
            fill="none"
            stroke="rgba(181,163,145,.35)"
            strokeWidth={0.6}
            strokeDasharray="2 7"
          />
          <path
            ref={glow}
            fill="none"
            stroke="#E9DCCB"
            strokeWidth={7}
            strokeLinecap="round"
            strokeOpacity={0.35}
            filter="url(#infBlur)"
          />
          <path
            ref={prog}
            fill="none"
            stroke="#F6F3E8"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <circle ref={halo} cx={500} cy={210} r={16} fill="rgba(246,243,232,.12)" />
          <circle ref={dot} cx={500} cy={210} r={5} fill="#F6F3E8" />
        </svg>

        {/* Left — Tower Views Circular Mask */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden
          className="pointer-events-none absolute left-[21%] top-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 -rotate-90 overflow-visible"
        >
          <circle cx={50} cy={50} r={48} fill="none" stroke="rgba(181,163,145,.22)" strokeWidth={0.4} />
          <circle
            ref={timer}
            cx={50}
            cy={50}
            r={48}
            fill="none"
            stroke="#E9DCCB"
            strokeWidth={0.8}
            strokeLinecap="round"
            strokeDasharray="301.6"
            strokeDashoffset="301.6"
          />
        </svg>
        <div className="absolute left-[21%] top-1/2 aspect-square w-[29.5%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-merlot-deep shadow-[0_40px_90px_-20px_rgba(0,0,0,.75),0_0_0_1.5px_rgba(233,220,203,.6),0_0_0_9px_#340D1A,0_0_0_11px_rgba(181,163,145,.35)]">
          {TOWERS.map((t, i) => {
            const on = i === idx;
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={t.cap}
                src="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.webp"
                alt={t.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  objectPosition: t.pos,
                  zIndex: on ? 3 : 1,
                  clipPath: on ? 'circle(75% at 50% 50%)' : 'circle(0% at 50% 50%)',
                  transform: `scale(${on ? 1.25 : 1.4})`,
                  transition: on
                    ? 'clip-path 1.2s cubic-bezier(.65,0,.25,1), transform 4s ease'
                    : 'clip-path 0s linear 1.2s, transform 0s linear 1.2s',
                }}
              />
            );
          })}
          <div className="absolute inset-0 z-[6] bg-[linear-gradient(to_top,rgba(35,8,17,.75)_0%,rgba(35,8,17,0)_42%),radial-gradient(circle,rgba(35,8,17,0)_55%,rgba(35,8,17,.4)_100%)]" />
          <div className="absolute inset-x-0 bottom-[10%] z-[7] grid justify-items-center">
            {TOWERS.map((t, i) => (
              <span
                key={t.cap}
                aria-hidden={i !== idx}
                className="max-w-[85%] truncate whitespace-nowrap rounded-full border border-white/60 bg-black/45 px-3 py-1 text-[clamp(7px,.75vw,10px)] uppercase tracking-[.24em] font-medium backdrop-blur-md transition-opacity duration-500 [grid-area:1/1]"
                style={{ opacity: i === idx ? 1 : 0, transitionDelay: i === idx ? '.5s' : '0s' }}
              >
                {t.cap}
              </span>
            ))}
          </div>
        </div>

        {/* Right — Element Typography & Dial */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden
          className="pointer-events-none absolute left-[79%] top-1/2 aspect-square w-[31%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
        >
          <path d={RING_TICKS} stroke="rgba(181,163,145,.55)" strokeWidth={0.25} fill="none" />
          <g
            style={{
              transform: `rotate(${rot * 72}deg)`,
              transformOrigin: '50px 50px',
              transition: 'transform 1.2s cubic-bezier(.22,.8,.2,1)',
            }}
          >
            <circle cx={50} cy={1.6} r={1.3} fill="#FFFFFF" />
          </g>
        </svg>
        <div className="absolute left-[79%] top-1/2 grid aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded-full border border-latte/40 bg-[radial-gradient(circle,rgba(181,163,145,.12)_0%,rgba(52,13,26,0)_70%)] text-center p-2">
          {WINGS.map((w, i) => (
            <span
              key={`n-${w.key}`}
              aria-hidden
              className="pointer-events-none font-serif text-[clamp(60px,16vw,260px)] font-light leading-none text-transparent transition-all duration-1000 [-webkit-text-stroke:1px_rgba(181,163,145,.2)] [grid-area:1/1]"
              style={{ opacity: i === idx ? 1 : 0, transform: `scale(${i === idx ? 1 : 0.88})` }}
            >
              0{i + 1}
            </span>
          ))}
          {WINGS.map((w, i) => (
            <div
              key={w.key}
              aria-hidden={i !== idx}
              className="flex flex-col items-center gap-[clamp(2px,.6vw,10px)] transition-all duration-700 [grid-area:1/1]"
              style={{
                opacity: i === idx ? 1 : 0,
                transform: `translateY(${i === idx ? 0 : 14}px)`,
                transitionDelay: i === idx ? '.3s' : '0s',
              }}
            >
              <span className="text-[clamp(7px,.85vw,11px)] uppercase tracking-[.28em] text-latte font-medium">{w.sk}</span>
              <span className="h-px w-4 sm:w-7 bg-latte/70" />
              <span className="font-serif text-[clamp(24px,5.2vw,96px)] font-light italic leading-[.85] text-foam">{w.label}</span>
              <span className="text-[clamp(7px,.85vw,11px)] uppercase tracking-[.22em] text-foam/85">{w.short}</span>
            </div>
          ))}
        </div>

        {/* 5 Element Node Buttons */}
        {WINGS.map((w, i) => {
          const p = infPt(NODE_T[i]),
            on = i === idx,
            size = on ? 'clamp(62px, 8.4vw, 116px)' : 'clamp(46px, 5.6vw, 82px)';

          const GLOW_MAP: Record<string, { border: string; glow: string; halo: string }> = {
            fire: {
              border: '#FFD39B',
              glow: 'rgba(255, 125, 30, 0.9)',
              halo: 'rgba(255, 75, 15, 0.45)',
            },
            water: {
              border: '#C0EEF5',
              glow: 'rgba(90, 200, 230, 0.85)',
              halo: 'rgba(40, 150, 210, 0.4)',
            },
            earth: {
              border: '#DDF0BE',
              glow: 'rgba(130, 200, 100, 0.85)',
              halo: 'rgba(80, 160, 60, 0.4)',
            },
            space: {
              border: '#E8D4FF',
              glow: 'rgba(180, 130, 255, 0.85)',
              halo: 'rgba(120, 70, 220, 0.4)',
            },
            air: {
              border: '#FFFFFF',
              glow: 'rgba(220, 235, 255, 0.9)',
              halo: 'rgba(160, 200, 255, 0.45)',
            },
          };
          const gCol = GLOW_MAP[w.key] || GLOW_MAP.fire;

          return (
            <button
              key={w.key}
              type="button"
              onClick={() => go(i)}
              aria-label={`${w.label} wing`}
              aria-pressed={on}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 sm:gap-1.5 focus:outline-none cursor-pointer"
              style={{ left: `${p.x / 10}%`, top: `${p.y / 4.2}%` }}
            >
              <span
                className="relative overflow-hidden rounded-full bg-[radial-gradient(circle,#2A0A15_0%,#16050C_75%)] transition-all duration-700"
                style={{
                  width: size,
                  height: size,
                  boxShadow: on
                    ? `0 0 0 2px ${gCol.border}, 0 0 35px ${gCol.glow}, 0 0 70px ${gCol.halo}`
                    : '0 0 0 1.2px rgba(181,163,145,0.45), 0 8px 24px rgba(0,0,0,0.6)',
                }}
              >
                <element-stage kind={w.key} mini="true" style={{ position: 'absolute', inset: 0 }} />
              </span>
              <span
                className="whitespace-nowrap text-[clamp(8px,.85vw,11px)] uppercase tracking-[.22em] sm:tracking-[.26em] text-latte transition-all mt-1"
                style={{ opacity: on ? 1 : 0.75, fontWeight: on ? 500 : 400 }}
              >
                {w.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Element Detail Section */}
      <div className="relative mt-8 sm:mt-12 grid gap-6 sm:gap-10 border-t border-foam/20 px-1 pt-6 sm:pt-8 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <span className="eyebrow text-latte">{el.label} wing</span>
          <h3 className="font-serif text-[clamp(24px,2.8vw,42px)] font-light leading-tight">
            {el.title}
          </h3>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous element wing"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-foam/45 text-sm hover:bg-foam hover:text-merlot transition-colors"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next element wing"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-foam/45 text-sm hover:bg-foam hover:text-merlot transition-colors"
            >
              →
            </button>
            <span className="text-xs uppercase tracking-[.2em] text-foam/60 ml-2">
              0{idx + 1} / 05
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-[15px] leading-relaxed sm:leading-loose text-foam/85">
          {el.desc}
        </p>

        <ul className="border-t border-foam/20 divide-y divide-foam/10">
          {el.amenities.map((a) => (
            <li key={a} className="flex justify-between items-center gap-3 py-2.5 sm:py-3 text-xs sm:text-[13px]">
              <span>{a}</span>
              <span className="text-latte">∞</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Crawlable accessibility summary */}
      <div className="sr-only">
        {WINGS.map((w) => (
          <p key={w.key}>
            {w.label} ({w.sk}) wing at DSR Infinity Kondapur: {w.title}. {w.desc} Amenities:{' '}
            {w.amenities.join(', ')}.
          </p>
        ))}
      </div>
    </section>
  );
}
