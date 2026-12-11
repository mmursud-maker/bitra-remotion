import {staticFile} from 'remotion';
export const C = {orange: '#FF5A1F', graphite: '#16141B', cobalt: '#2F4CFF', white: '#FFFFFF'};
export const fontCss = `
@font-face{font-family:Figtree;src:url(${staticFile('lat.woff2')}) format('woff2');font-weight:100 900;unicode-range:U+0000-00FF,U+0131,U+2000-206F,U+20AC}
@font-face{font-family:Figtree;src:url(${staticFile('ext.woff2')}) format('woff2');font-weight:100 900;unicode-range:U+0100-02BA,U+02BD-02FF,U+1E00-1EFF}`;
