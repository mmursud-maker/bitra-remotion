import React from 'react';
import {spring} from 'remotion';
import {C} from '../brand';
import type {Chip as ChipT} from './types';

export const FPS = 30;
export const pop = (t: number, at: number) => spring({frame: Math.round((t - at) * FPS), fps: FPS, config: {damping: 11, stiffness: 160}});
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x), 3);

const POS: Record<string, React.CSSProperties> = {
  tl: {left: 70, top: 250}, tr: {right: 70, top: 250}, bl: {left: 70, top: 1150}, br: {right: 70, top: 1150},
  tc: {left: 0, right: 0, top: 230, marginInline: 'auto', width: 'fit-content'},
};
const STY: Record<string, React.CSSProperties> = {
  orange: {background: C.orange, color: '#fff'}, dark: {background: C.graphite, color: '#fff'},
  blue: {background: C.cobalt, color: '#fff'}, light: {background: '#fff', color: C.graphite},
};
export const Chips: React.FC<{chips?: ChipT[]; t: number; wordAt: (i: number) => number; base?: number}> = ({chips, t, wordAt, base = 0}) => (
  <>{(chips ?? []).map((c, i) => {
    const at = c.atWord !== undefined ? wordAt(c.atWord) - 0.1 : base + 0.15 + i * 0.3;
    const k = pop(t, at);
    return <div key={i} style={{position: 'absolute', padding: '18px 34px', borderRadius: 60, fontWeight: 800, fontSize: 46, whiteSpace: 'nowrap',
      boxShadow: '0 10px 30px rgba(0,0,0,.25)', opacity: t < at ? 0 : 1, transform: `scale(${0.6 + 0.4 * k})`, ...POS[c.pos ?? 'tl'], ...STY[c.style ?? 'orange']}}>{c.text}</div>;
  })}</>
);
