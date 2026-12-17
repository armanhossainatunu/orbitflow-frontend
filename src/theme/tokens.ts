/**
 * OrbitFlow Design System Tokens
 * Extracted directly from Stitch project:
 * projects/13309639951734391683 ("OrbitFlow — Design System")
 */

export const orbitflowColors = {
  light: {
    primary: "#4F46E5",
    onPrimary: "#FFFFFF",
    primaryHover: "#4338CA",
    surface: "#F8FAFC",
    onSurface: "#0F172A",
    surfaceCard: "#FFFFFF",
    onSurfaceCard: "#0F172A",
    onSurfaceSecondary: "#475569",
    onSurfaceMuted: "#64748B",
    border: "#E2E8F0",
    borderSubtle: "#F1F5F9",
    internalContainer: "#EEF2FF",
    onInternalContainer: "#3730A3",
    clientContainer: "#ECFDF5",
    onClientContainer: "#047857",
    clientAltContainer: "#F5F3FF",
    onClientAltContainer: "#6D28D9",
    warningContainer: "#FFFBEB",
    onWarningContainer: "#B45309",
    errorContainer: "#FEF2F2",
    onErrorContainer: "#B91C1C",
  },
  dark: {
    primary: "#8582FF",
    onPrimary: "#0F0069",
    primaryHover: "#A4A1FF",
    surface: "#0B1120",
    onSurface: "#F8FAFC",
    surfaceCard: "#111827",
    onSurfaceCard: "#F8FAFC",
    onSurfaceSecondary: "#CBD5E1",
    onSurfaceMuted: "#94A3B8",
    border: "#1E293B",
    borderSubtle: "#1E293B",
    internalContainer: "#1E1B4B",
    onInternalContainer: "#E0E7FF",
    clientContainer: "#022C22",
    onClientContainer: "#6EE7B7",
    clientAltContainer: "#2E1065",
    onClientAltContainer: "#DDD6FE",
    warningContainer: "#451A03",
    onWarningContainer: "#FCD34D",
    errorContainer: "#450A0A",
    onErrorContainer: "#FCA5A5",
  },
} as const;

export type OrbitflowColorMode = keyof typeof orbitflowColors;

export const orbitflowTypography = {
  fonts: {
    sans: "Inter",
    mono: "Source Code Pro",
  },
  scale: {
    kpiLg: {
      fontFamily: "Inter",
      fontSize: 30,
      fontWeight: 700,
      lineHeight: "36px",
      letterSpacing: "-0.025em",
      fontFeatureSettings: '"tnum" 1',
    },
    headlineLg: {
      fontFamily: "Inter",
      fontSize: 24,
      fontWeight: 600,
      lineHeight: "32px",
      letterSpacing: "-0.02em",
    },
    titleMd: {
      fontFamily: "Inter",
      fontSize: 16,
      fontWeight: 600,
      lineHeight: "24px",
      letterSpacing: "-0.01em",
    },
    bodyMd: {
      fontFamily: "Inter",
      fontSize: 14,
      fontWeight: 400,
      lineHeight: "20px",
      letterSpacing: "0em",
    },
    bodyMdMedium: {
      fontFamily: "Inter",
      fontSize: 14,
      fontWeight: 500,
      lineHeight: "20px",
      letterSpacing: "0em",
    },
    labelSm: {
      fontFamily: "Inter",
      fontSize: 12,
      fontWeight: 500,
      lineHeight: "16px",
      letterSpacing: "0em",
    },
    labelMono: {
      fontFamily: "Source Code Pro",
      fontSize: 12,
      fontWeight: 500,
      lineHeight: "16px",
      letterSpacing: "0em",
    },
  },
} as const;

export const orbitflowSpacing = {
  gutterXs: 4,
  gutterSm: 8,
  gutterMd: 16,
  gutterLg: 24,
  gutterXl: 32,
  section: 32,
  pageMargin: 32,
} as const;

export const orbitflowRadius = {
  sm: 6,
  default: 8,
  md: 8,
  lg: 12,
  full: 9999,
} as const;

export const orbitflowMotion = {
  stateChange: {
    durationMs: 120,
    timingFunction: "ease-out",
  },
  surfaceEnter: {
    durationMs: 180,
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)",
  },
} as const;
