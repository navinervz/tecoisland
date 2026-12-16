// ---------------------------------------------------------------------------
// تم مرکزی. برای رفتن به «یاقوت کبود» فقط PALETTE را به 'sapphire' تغییر بده.
// ---------------------------------------------------------------------------
export type PaletteName = 'turquoise' | 'sapphire';
export const PALETTE: PaletteName = 'turquoise';

const palettes = {
  // مطابق عکس مرجع
  turquoise: {
    bg: '#050c1c',
    fog: '#061024',
    floor: '#08122a',
    neon: '#5fd0ff',
    neonDeep: '#2b7fe0',
    accentA: '#5fd0ff',
    accentB: '#3f9bff',
    accentC: '#7fb0ff',
    glass: '#9fd0ff',
  },
  // طبق PRD اصلی Teco
  sapphire: {
    bg: '#0A0A0B',
    fog: '#0A1A3F',
    floor: '#0A1430',
    neon: '#4169E1',
    neonDeep: '#0F52BA',
    accentA: '#4169E1',
    accentB: '#6C8CFF',
    accentC: '#8FA9FF',
    glass: '#8FA9FF',
  },
};

export const THEME = palettes[PALETTE];
