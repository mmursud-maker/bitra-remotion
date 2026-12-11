import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {C, fontCss} from './brand';

export type EndCardProps = {product: string; price: string | null; image: string; whatsapp: string};

export const EndCard: React.FC<EndCardProps> = ({product, price, image, whatsapp}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = (delay: number) => spring({frame: f - delay, fps, config: {damping: 12, stiffness: 140}});
  const glow = interpolate(Math.sin(f / 8), [-1, 1], [0.7, 1]);
  return (
    <AbsoluteFill style={{background: C.orange, fontFamily: 'Figtree', alignItems: 'center'}}>
      <style>{fontCss}</style>
      <div style={{position: 'absolute', left: 48, top: 70, background: C.graphite, color: '#fff', fontWeight: 900, fontSize: 44, padding: '10px 30px 14px', borderRadius: 40}}>bıtra</div>
      <div style={{position: 'absolute', width: 1500, height: 1500, top: -100, borderRadius: '50%', opacity: glow,
        background: 'radial-gradient(circle, rgba(255,235,200,.9) 0%, rgba(255,200,140,.35) 25%, rgba(255,90,31,0) 55%)'}} />
      <Img src={staticFile(image)} style={{position: 'absolute', top: 230, height: 560,
        transform: `translateY(${(1 - s(0)) * -250}px) scale(${0.8 + 0.2 * s(0)})`}} />
      <div style={{position: 'absolute', top: 840, fontWeight: 900, fontSize: 62, color: '#fff', opacity: s(8)}}>{product}</div>
      <div style={{position: 'absolute', top: 920, fontWeight: 900, fontSize: price ? 220 : 110, color: C.graphite, letterSpacing: -6,
        transform: `scale(${s(16)})`}}>{price ?? 'Qiymət üçün yaz'}</div>
      <div style={{position: 'absolute', top: 1200, background: C.graphite, color: '#fff', fontWeight: 800, fontSize: 54, padding: '22px 44px', borderRadius: 60,
        transform: `scale(${s(26)})`}}>WhatsApp: {whatsapp}</div>
      <div style={{position: 'absolute', top: 1650, fontWeight: 800, fontSize: 48, color: '#fff', opacity: s(34)}}>bitra.az</div>
    </AbsoluteFill>
  );
};
