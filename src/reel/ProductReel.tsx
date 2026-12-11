import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, CalculateMetadataFunction} from 'remotion';
import {C, fontCss} from '../brand';
import {SCENES} from './Scenes';
import {FPS} from './ui';
import type {ReelProps, Spec, Timeline} from './types';

export const BRANDS = {
  bitra: {logo: 'bıtra', whatsapp: '010 433 68 58', site: 'bitra.az', accent: C.orange},
  notepal: {logo: 'Notepal', whatsapp: '055 753 23 11', site: 'notepal.az', accent: C.orange},
};

export const calcReel: CalculateMetadataFunction<ReelProps> = async ({props}) => {
  const base = `products/${props.slug}`;
  const spec: Spec = await (await fetch(staticFile(`${base}/spec.json`))).json();
  const timeline: Timeline = await (await fetch(staticFile(`${base}/timeline.json`))).json();
  return {durationInFrames: Math.ceil(timeline.total * FPS), props: {...props, spec, timeline}};
};

const Captions: React.FC<{tl: Timeline; t: number; accent: string}> = ({tl, t, accent}) => {
  const ln = tl.lines.find((l) => t >= l.start - 0.05 && t < l.start + l.dur + 0.2);
  if (!ln) return null;
  return <div style={{position: 'absolute', left: 70, right: 70, top: 1330, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: '#fff', borderLeft: `14px solid ${accent}`, borderRadius: 22, padding: '22px 34px', fontWeight: 800, fontSize: 58,
      lineHeight: 1.18, color: C.graphite, textAlign: 'center', boxShadow: '0 14px 40px rgba(0,0,0,.35)', maxWidth: 940}}>
      {ln.words.map((w, k) => <span key={k} style={{display: 'inline-block', margin: '0 7px', opacity: t >= w.t - 0.03 ? 1 : 0,
        color: t >= w.t - 0.03 && t < w.e + 0.05 ? accent : C.graphite}}>{w.w}</span>)}
    </div>
  </div>;
};

export const ProductReel: React.FC<ReelProps> = ({slug, brand = 'bitra', spec, timeline}) => {
  const frame = useCurrentFrame(); const t = frame / FPS;
  if (!spec || !timeline) return null;
  const B = BRANDS[brand]; const dir = `products/${slug}`; const L = timeline.lines;
  const starts = spec.scenes.map((s) => (s.line === 1 ? 0 : L[s.line - 1].start - 0.05));
  const idx = Math.max(0, starts.findLastIndex((x) => t >= x)); const s = spec.scenes[idx];
  const wordAt = (i: number) => L[s.line - 1].words[Math.min(i, L[s.line - 1].words.length - 1)].t;
  const Comp = SCENES[s.type];
  // səs effektləri — səhnə növünə görə avtomatik
  const sfx: [string, number, number][] = [];
  spec.scenes.forEach((sc, i) => {
    const w = (k: number) => L[sc.line - 1].words[k].t;
    if (i > 0 && sc.type !== 'glow') sfx.push(['whoosh', starts[i] - 0.15, 0.35]);
    if (sc.type === 'hook' && sc.flash) sfx.push(['switch', 0, 0.45]);
    if (sc.type === 'product' && sc.swap) sfx.push(['whoosh', w(sc.swap.atWord) - 0.15, 0.3]);
    if (sc.type === 'glow') sfx.push(['glow', w(sc.onWord ?? 0) - 0.1, 0.5]);
    if (sc.type === 'levels') [0, 0.45, 0.9].forEach((x) => sfx.push(['click', w(sc.atWord ?? 0) + x, 0.55]));
    if (sc.type === 'end') { if (sc.priceWord !== undefined) sfx.push(['ding', w(sc.priceWord) - 0.1, 0.45]); if (sc.waWord !== undefined) sfx.push(['click', w(sc.waWord) - 0.1, 0.4]); }
  });
  return <AbsoluteFill style={{fontFamily: 'Figtree', background: C.graphite}}>
    <style>{fontCss}</style>
    {Comp && <Comp s={s} t={t} t0={starts[idx]} wordAt={wordAt} dir={dir} whatsapp={B.whatsapp} site={B.site} accent={B.accent} />}
    <div style={{position: 'absolute', left: 48, top: 70, background: s.type === 'end' ? C.graphite : B.accent, color: '#fff', fontWeight: 900, fontSize: 44,
      padding: '10px 30px 14px', borderRadius: 40, letterSpacing: -1}}>{B.logo}</div>
    {s.type !== 'end' || true ? <Captions tl={timeline} t={t} accent={B.accent} /> : null}
    {L.map((l, i) => <Sequence key={'v' + i} from={Math.round(l.start * FPS)} layout="none"><Audio src={staticFile(l.audio)} /></Sequence>)}
    {sfx.map(([n, at, v], i) => <Sequence key={'s' + i} from={Math.max(0, Math.round(at * FPS))} layout="none"><Audio src={staticFile(`sfx/${n}.mp3`)} volume={v} /></Sequence>)}
  </AbsoluteFill>;
};
