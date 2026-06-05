export const designSystem = {
  colors: {
    background: {
      base: '#050910',
      panel: '#1B2A3A',
      panelSoft: '#223447',
      lightSection: '#EEF2F7'
    },
    text: {
      primary: '#F5F7FA',
      muted: '#B6C2CF',
      dark: '#102033'
    },
    accent: {
      base: '#FF5C47',
      hover: '#FF725F',
      soft: 'rgba(255, 92, 71, 0.14)'
    },
    border: {
      strong: 'rgba(245, 247, 250, 0.24)',
      subtle: 'rgba(245, 247, 250, 0.14)',
      dark: 'rgba(16, 32, 51, 0.24)'
    }
  },
  fonts: {
    display: "'Space Grotesk', 'Segoe UI', sans-serif",
    body: "'Nunito Sans', 'Segoe UI', sans-serif"
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.9rem',
    '4xl': '2.5rem'
  },
  spacing: {
    unit: 8,
    scale: {
      s1: '0.5rem',
      s2: '1rem',
      s3: '1.5rem',
      s4: '2rem',
      s5: '3rem',
      s6: '4rem'
    }
  },
  layout: {
    maxWidth: '1200px',
    sectionPadding: 'py-16 md:py-24',
    cardRadius: 'rounded-sm'
  },
  effects: {
    gridOverlay:
      'linear-gradient(rgba(245,247,250,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(245,247,250,0.06) 1px, transparent 1px)',
    dottedPath: 'radial-gradient(circle, rgba(245,247,250,0.5) 1px, transparent 1px)'
  }
} as const

export type DesignSystem = typeof designSystem
