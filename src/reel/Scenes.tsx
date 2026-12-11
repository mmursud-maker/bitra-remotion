import React from 'react';
import {AbsoluteFill, Img, staticFile, interpolate} from 'remotion';
import {C} from '../brand';
import {Chips, pop, clamp, easeOut} from './ui';
import type {Scene} from './types';

export type SP = {s: Scene; t: number; t0: number; wordAt: (i: number) => number; dir: string; whatsapp: string; site: string; accent: string};
const img = (dir: string, f: string) => staticFile(`${dir}/${f}`);
const glowBg = (a: number) => `radial-gradient(circle, rgba(255,196,120,${0.95 * a}) 0%, rgba(255,160,80,${0.45 * a}) 25%, rgba(255,140,60,0) 60%)`;

export const Hook: React.FC<SP> = ({s, t, t0}) => {
  const d = t - t0; const g = s.flash ? clamp(1 - d / 0.7) : 0;
  return <AbsoluteFill style={{background: '#0b0f1c'}}>
    <div style={{position: 'absolute', left: -200, right: -200, top: -400, height: 1500, opacity: g,
      background: 'radial-gradient(ellipse at 50% 20%, #fff 0%, #fffbe8 35%, rgba(255,255,255,0) 70%)'}} />
    <div style={{position: 'absolute', top: 470, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 60, color: '#5a6788'}}>{s.small}</div>
    <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontWeight: 900, fontSize: 300, letterSpacing: -6,
      color: `rgb(${43 + g * 200},${53 + g * 190},${80 + g * 160})`, transform: `scale(${1 + 0.04 * Math.sin(d * 6)})`}}>{s.big}</div>
  </AbsoluteFill>;
};

export const Product: React.FC<SP> = ({s, t, t0, wordAt, dir}) => {
  const d = t - t0; const ts = s.swap ? wordAt(s.swap.atWord) : 1e9; const sw = t >= ts; const k = easeOut((t - ts) / 0.4);
  return <AbsoluteFill style={{background: '#F3EEE7'}}>
    <Img src={img(dir, s.image)} style={{position: 'absolute', width: 1150, left: -35, top: 180, mixBlendMode: 'multiply',
      opacity: sw ? clamp(1 - (t - ts) / 0.2) : 1, transform: `scale(${1.12 - 0.12 * easeOut(d / 0.5) + 0.02 * d})`}} />
    {s.swap && <Img src={img(dir, s.swap.image)} style={{position: 'absolute', width: 1150, left: -35, top: 180, mixBlendMode: 'multiply',
      opacity: sw ? clamp((t - ts) / 0.2) : 0, transform: `translateX(${(1 - k) * 400}px) rotate(${(1 - k) * 10}deg)`}} />}
    {!sw && <Chips chips={s.chips} t={t} wordAt={wordAt} base={t0} />}
    {sw && <Chips chips={s.swap.chips} t={t} wordAt={wordAt} base={ts} />}
  </AbsoluteFill>;
};

export const Glow: React.FC<SP> = ({s, t, t0, wordAt, dir}) => {
  const dk = easeOut((t - t0) / 0.5); const lv = easeOut((t - (wordAt(s.onWord ?? 0) - 0.05)) / 0.6);
  const c = (a: number, b: number) => Math.round(a - (a - b) * dk);
  return <AbsoluteFill style={{background: `rgb(${c(243, 14)},${c(238, 12)},${c(231, 18)})`}}>
    <div style={{position: 'absolute', left: -400, top: -140, width: 1880, height: 1880, borderRadius: '50%', background: glowBg(1), opacity: lv, transform: `scale(${0.5 + 0.5 * lv})`}} />
    <Img src={img(dir, s.image)} style={{position: 'absolute', height: 900, left: '50%', top: 380, transform: 'translateX(-50%)',
      filter: `brightness(${0.32 + 0.8 * lv}) sepia(${0.35 * lv}) drop-shadow(0 0 ${60 * lv}px rgba(255,190,110,${lv}))`}} />
    <Chips chips={s.chips} t={t} wordAt={wordAt} base={t0} />
  </AbsoluteFill>;
};

export const Photo: React.FC<SP> = ({s, t, t0, wordAt, dir}) => {
  const d = t - t0;
  return <AbsoluteFill style={{background: s.bg ?? '#1d1712'}}>
    <Img src={img(dir, s.image)} style={{position: 'absolute', width: 1340, left: -130, top: 120, transform: `scale(${1 + 0.05 * d}) translateY(${-6 * d}px)`}} />
    <Chips chips={s.chips} t={t} wordAt={wordAt} base={t0} />
  </AbsoluteFill>;
};

export const Grid: React.FC<SP> = ({s, t, t0, wordAt, dir, accent}) => {
  const L = s.labels ?? []; const tops = [420, 420, 902, 902]; const lefts = [8, 458, 8, 458];
  return <AbsoluteFill style={{background: '#E9DFD3'}}>
    <div style={{position: 'absolute', left: 90, top: 200, width: 900, height: 973, borderRadius: 30, overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(0,0,0,.3)', transform: `scale(${0.92 + 0.08 * easeOut((t - t0) / 0.4)})`}}>
      <Img src={img(dir, s.image)} style={{width: 900, display: 'block'}} />
      {L.map((l: any, i: number) => <div key={i} style={{position: 'absolute', left: lefts[i], top: tops[i], width: 434, height: 62,
        background: t >= wordAt(l.atWord) - 0.05 ? accent : C.graphite, color: '#fff', fontWeight: 800, fontSize: 36,
        display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0 0 14px 14px'}}>{l.text}</div>)}
    </div>
  </AbsoluteFill>;
};

export const Levels: React.FC<SP> = ({s, t, t0, wordAt, dir, accent}) => {
  const tz = wordAt(s.atWord ?? 0); const steps = [tz, tz + 0.45, tz + 0.9];
  const lvl = t < tz ? 3 : t < tz + 0.45 ? 1 : t < tz + 0.9 ? 2 : 3; const g = [0, 0.35, 0.65, 1][lvl];
  const hit = steps.find((x) => t >= x && t < x + 0.4);
  return <AbsoluteFill style={{background: '#1a1510'}}>
    {s.bg && <Img src={img(dir, s.bg)} style={{position: 'absolute', width: 1300, left: -110, top: 60, filter: 'blur(10px) brightness(.55)'}} />}
    <div style={{position: 'absolute', left: -300, top: 0, width: 1680, height: 1680, borderRadius: '50%', background: glowBg(0.85), opacity: g}} />
    <Img src={img(dir, s.image)} style={{position: 'absolute', height: 820, left: '50%', top: 420, transform: 'translateX(-50%)',
      filter: `brightness(${0.55 + 0.6 * g}) sepia(${0.3 * g}) drop-shadow(0 0 ${50 * g}px rgba(255,190,110,${g}))`}} />
    {hit !== undefined && <div style={{position: 'absolute', width: 150, height: 150, borderRadius: '50%', border: `8px solid ${accent}`, left: 465, top: 990,
      opacity: 1 - (t - hit) / 0.4, transform: `scale(${0.6 + 0.8 * (t - hit) / 0.4})`}} />}
    <div style={{position: 'absolute', right: 70, top: 520, display: 'flex', flexDirection: 'column-reverse', gap: 16}}>
      {[0, 1, 2].map((k) => <div key={k} style={{width: 90, height: 56, borderRadius: 14, background: k < lvl ? '#FFB866' : 'rgba(255,255,255,.18)',
        boxShadow: k < lvl ? '0 0 30px #FFB866' : 'none'}} />)}
    </div>
    <Chips chips={s.chips} t={t} wordAt={wordAt} base={t0} />
  </AbsoluteFill>;
};

export const Counter: React.FC<SP> = ({s, t, t0, accent}) => {
  const d = t - t0; const v = s.value * easeOut(d / 0.7);
  return <AbsoluteFill style={{background: C.graphite}}>
    <div style={{position: 'absolute', top: 470, width: '100%', textAlign: 'center', fontWeight: 900, fontSize: 330, letterSpacing: -8, color: accent,
      transform: `scale(${0.8 + 0.2 * pop(t, t0)})`}}>{v.toFixed(s.decimals ?? 0)}{s.unit}</div>
    <div style={{position: 'absolute', top: 880, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 64, color: '#fff', opacity: clamp((d - 0.9) / 0.25)}}>{s.sub}</div>
  </AbsoluteFill>;
};

export const End: React.FC<SP> = ({s, t, t0, wordAt, dir, whatsapp, site, accent}) => {
  const d = t - t0; const tp = s.priceWord !== undefined ? wordAt(s.priceWord) - 0.1 : t0 + 0.6; const tw = s.waWord !== undefined ? wordAt(s.waWord) - 0.1 : t0 + 1.2;
  const glow = interpolate(Math.sin(d * 4), [-1, 1], [0.75, 1]);
  return <AbsoluteFill style={{background: accent, alignItems: 'center'}}>
    <div style={{position: 'absolute', width: 1680, height: 1680, top: -60, borderRadius: '50%', opacity: glow,
      background: 'radial-gradient(circle, rgba(255,235,200,.9) 0%, rgba(255,200,140,.35) 25%, rgba(255,90,31,0) 55%)'}} />
    <Img src={img(dir, s.image)} style={{position: 'absolute', top: 230, height: 560, filter: 'brightness(1.08) drop-shadow(0 0 50px rgba(255,240,200,.9))',
      transform: `translateY(${(1 - easeOut(d / 0.5)) * -200}px)`}} />
    <div style={{position: 'absolute', top: 830, fontWeight: 900, fontSize: 62, color: '#fff'}}>{s.product}</div>
    <div style={{position: 'absolute', top: 900, fontWeight: 900, fontSize: s.price ? 220 : 110, letterSpacing: -6, color: C.graphite,
      opacity: t < tp ? 0 : 1, transform: `scale(${0.6 + 0.4 * pop(t, tp)})`}}>{s.price ?? 'Qiymət üçün yaz'}</div>
    <div style={{position: 'absolute', top: 1170, background: C.graphite, color: '#fff', fontWeight: 800, fontSize: 54, padding: '22px 44px', borderRadius: 60,
      opacity: t < tw ? 0 : 1, transform: `scale(${0.6 + 0.4 * pop(t, tw)})`}}>WhatsApp: {whatsapp}</div>
    <div style={{position: 'absolute', top: 1650, fontWeight: 800, fontSize: 48, color: '#fff'}}>{site}</div>
  </AbsoluteFill>;
};

export const SCENES: Record<string, React.FC<SP>> = {hook: Hook, product: Product, glow: Glow, photo: Photo, grid: Grid, levels: Levels, counter: Counter, end: End};
