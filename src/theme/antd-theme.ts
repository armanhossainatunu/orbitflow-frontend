import type { ThemeConfig } from "antd";
import { theme } from "antd";
import {
  type OrbitflowColorMode,
  orbitflowColors,
  orbitflowRadius,
  orbitflowSpacing,
} from "./tokens";

const FONT_FAMILY_SANS =
  'var(--font-inter), Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_FAMILY_MONO =
  'var(--font-source-code-pro), "Source Code Pro", monospace';

export function getAntdTheme(mode: OrbitflowColorMode = "light"): ThemeConfig {
  const palette = orbitflowColors[mode];
  const isDark = mode === "dark";

  return {
    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: palette.primary,
      colorPrimaryHover: palette.primaryHover,
      colorSuccess: palette.onClientContainer,
      colorSuccessBg: palette.clientContainer,
      colorWarning: palette.onWarningContainer,
      colorWarningBg: palette.warningContainer,
      colorError: palette.onErrorContainer,
      colorErrorBg: palette.errorContainer,
      colorInfo: palette.primary,
      colorInfoBg: palette.internalContainer,

      colorBgLayout: palette.surface,
      colorBgContainer: palette.surfaceCard,
      colorBgElevated: palette.surfaceCard,

      colorBorder: palette.border,
      colorBorderSecondary: palette.borderSubtle,

      colorText: palette.onSurface,
      colorTextSecondary: palette.onSurfaceSecondary,
      colorTextTertiary: palette.onSurfaceMuted,

      fontFamily: FONT_FAMILY_SANS,
      fontFamilyCode: FONT_FAMILY_MONO,
      fontSize: 14,
      fontSizeHeading1: 30,
      fontSizeHeading2: 24,
      fontSizeHeading3: 16,

      borderRadius: orbitflowRadius.default,
      borderRadiusSM: orbitflowRadius.sm,
      borderRadiusLG: orbitflowRadius.lg,

      paddingXS: orbitflowSpacing.gutterXs,
      paddingSM: orbitflowSpacing.gutterSm,
      padding: orbitflowSpacing.gutterMd,
      paddingMD: orbitflowSpacing.gutterMd,
      paddingLG: orbitflowSpacing.gutterLg,
      paddingXL: orbitflowSpacing.gutterXl,

      boxShadow: "none",
      boxShadowSecondary: "none",
    },
    components: {
      Button: {
        borderRadius: orbitflowRadius.sm,
        fontWeight: 500,
        primaryColor: palette.onPrimary,
        defaultBg: palette.surfaceCard,
        defaultBorderColor: palette.border,
        defaultColor: palette.onSurface,
      },
      Card: {
        borderRadiusLG: orbitflowRadius.md,
        colorBgContainer: palette.surfaceCard,
        colorBorderSecondary: palette.border,
        paddingLG: orbitflowSpacing.gutterLg,
      },
      Input: {
        borderRadius: orbitflowRadius.md,
        colorBgContainer: palette.surfaceCard,
        colorBorder: palette.border,
      },
      Select: {
        borderRadius: orbitflowRadius.md,
      },
      Modal: {
        borderRadiusLG: orbitflowRadius.md,
        contentBg: palette.surfaceCard,
        headerBg: palette.surfaceCard,
      },
      Tag: {
        borderRadiusSM: orbitflowRadius.sm,
      },
      Layout: {
        bodyBg: palette.surface,
        headerBg: palette.surfaceCard,
        siderBg: palette.surfaceCard,
      },
    },
  };
}

export const orbitflowLightTheme: ThemeConfig = getAntdTheme("light");
export const orbitflowDarkTheme: ThemeConfig = getAntdTheme("dark");
