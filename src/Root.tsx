import React from 'react';
import {Composition} from 'remotion';
import {EndCard, EndCardProps} from './EndCard';
import {ProductReel, calcReel} from './reel/ProductReel';
import type {ReelProps} from './reel/types';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ProductReel" component={ProductReel} width={1080} height={1920} fps={30} durationInFrames={900}
      defaultProps={{slug: 'ldnio-y2', brand: 'bitra'} as ReelProps} calculateMetadata={calcReel} />
    <Composition id="EndCard" component={EndCard} width={1080} height={1920} fps={30} durationInFrames={90}
      defaultProps={{product: 'LDNIO Y2 Gecə lampası', price: '15 AZN', image: 'products/ldnio-y2/img/front.png', whatsapp: '010 433 68 58'} as EndCardProps} />
  </>
);
