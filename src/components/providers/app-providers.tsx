"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { App, ConfigProvider } from "antd";
import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Provider } from "react-redux";
import { type AppStore, makeStore } from "@/store";
import { getAntdTheme } from "@/theme/antd-theme";
import type { OrbitflowColorMode } from "@/theme/tokens";

const THEME_STORAGE_KEY = "orbitflow_theme_mode";
const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

interface ThemeModeContextValue {
  colorMode: OrbitflowColorMode;
  mounted: boolean;
  setColorMode: (mode: OrbitflowColorMode) => void;
  toggleColorMode: () => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

export function useThemeMode(): ThemeModeContextValue {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error("useThemeMode must be used within AppProviders");
  }
  return ctx;
}

interface AppProvidersProps {
  children: ReactNode;
  initialColorMode?: OrbitflowColorMode;
}

export function AppProviders({
  children,
  initialColorMode = "light",
}: AppProvidersProps) {
  const [colorMode, setColorModeState] =
    useState<OrbitflowColorMode>(initialColorMode);
  const [mounted, setMounted] = useState(false);

  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            retry: 1,
          },
        },
      }),
  );

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      setColorModeState(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.setAttribute("data-theme", initialColorMode);
    }
  }, [initialColorMode]);

  const setColorMode = useCallback((mode: OrbitflowColorMode) => {
    setColorModeState(mode);
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    document.documentElement.setAttribute("data-theme", mode);
  }, []);

  const toggleColorMode = useCallback(() => {
    setColorModeState((prev) => {
      const next: OrbitflowColorMode = prev === "light" ? "dark" : "light";
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }, []);

  return (
    <Provider store={storeRef.current}>
      <GoogleOAuthProvider clientId={googleClientId}>
        <ThemeModeContext.Provider
          value={{ colorMode, mounted, setColorMode, toggleColorMode }}
        >
          <AntdRegistry>
            <ConfigProvider theme={getAntdTheme(colorMode)}>
              <App>
                <QueryClientProvider client={queryClient}>
                  {children}
                  <ReactQueryDevtools initialIsOpen={false} />
                </QueryClientProvider>
              </App>
            </ConfigProvider>
          </AntdRegistry>
        </ThemeModeContext.Provider>
      </GoogleOAuthProvider>
    </Provider>
  );
}
