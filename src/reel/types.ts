export type Chip = {text: string; pos?: 'tl' | 'tr' | 'bl' | 'br' | 'tc'; style?: 'orange' | 'dark' | 'blue' | 'light'; atWord?: number};
export type Scene = {line: number; type: string; [k: string]: any};
export type Spec = {title: string; lines: {say: string; show?: Record<string, string>}[]; scenes: Scene[]; whatsapp: string; site: string};
export type Word = {w: string; t: number; e: number};
export type Line = {start: number; dur: number; audio: string; words: Word[]};
export type Timeline = {lines: Line[]; total: number};
export type ReelProps = {slug: string; brand?: 'bitra' | 'notepal'; spec?: Spec; timeline?: Timeline};
