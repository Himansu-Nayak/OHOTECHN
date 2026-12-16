/**
 * OHO TECH — Obsidian & Amber Semantic Design System (TypeScript Tokens & Component Variants)
 */

export const ohoTokens = {
  colors: {
    obsidian: '#111111',
    obsidianDeep: '#0B0B0B',
    obsidianRaised: '#181818',
    graphite: '#242424',
    graphiteLight: '#2D2D2D',
    amber: '#FF9B36',
    amberHover: '#F28A22',
    amberDeep: '#D97719',
    amberSoft: '#F3D0A1',
    amberGlow: 'rgba(255, 155, 54, 0.16)',
    textPrimary: '#F8F6F2',
    textSecondary: '#C5BDB2',
    textMuted: '#918A80',
    textDisabled: '#68635D',
    border: '#33302C',
    borderSubtle: '#292724',
    borderActive: '#FF9B36',
    surfaceOverlay: 'rgba(17, 17, 17, 0.92)',
    success: '#28B879',
    warning: '#E9A23B',
    error: '#EF5B5B',
    info: '#65A8E8',
  },
  fonts: {
    heading: 'var(--font-space-grotesk), var(--font-inter), system-ui, sans-serif',
    body: 'var(--font-inter), system-ui, -apple-system, sans-serif',
    mono: 'var(--font-mono), monospace',
  },
} as const;

export const ohoVariants = {
  button: {
    primary:
      'bg-[#FF9B36] hover:bg-[#F28A22] active:bg-[#D97719] text-[#0B0B0B] font-bold shadow-[0_8px_24px_-4px_rgba(255,155,54,0.24)] border border-[#FF9B36]',
    secondary:
      'bg-[#181818] hover:bg-[#242424] text-[#F8F6F2] border border-[#33302C] hover:border-[#FF9B36]/50',
    ghost:
      'bg-transparent hover:bg-[#242424]/70 text-[#C5BDB2] hover:text-[#F8F6F2] border border-transparent',
    danger:
      'bg-[#EF5B5B]/15 hover:bg-[#EF5B5B]/25 text-[#EF5B5B] border border-[#EF5B5B]/40',
  },
  card: {
    obsidian: 'bg-[#111111] border border-[#292724] rounded-3xl shadow-[0_8px_24px_-4px_rgba(0,0,0,0.65)]',
    raised: 'bg-[#181818] border border-[#33302C] rounded-3xl shadow-[0_8px_24px_-4px_rgba(0,0,0,0.65)]',
    interactive:
      'bg-[#111111] border border-[#292724] hover:border-[#FF9B36]/50 hover:bg-[#181818] rounded-3xl transition-all duration-300',
  },
  badge: {
    amber: 'bg-[#FF9B36]/12 text-[#FF9B36] border border-[#FF9B36]/30',
    neutral: 'bg-[#242424] text-[#C5BDB2] border border-[#33302C]',
    success: 'bg-[#28B879]/12 text-[#28B879] border border-[#28B879]/30',
    warning: 'bg-[#E9A23B]/12 text-[#E9A23B] border border-[#E9A23B]/30',
    error: 'bg-[#EF5B5B]/12 text-[#EF5B5B] border border-[#EF5B5B]/30',
    info: 'bg-[#65A8E8]/12 text-[#65A8E8] border border-[#65A8E8]/30',
  },
  input: {
    base: 'w-full rounded-2xl bg-[#181818] border border-[#33302C] text-[#F8F6F2] placeholder:text-[#68635D] focus:outline-none focus:border-[#FF9B36] focus:ring-1 focus:ring-[#FF9B36]/40 transition-colors',
  },
} as const;
