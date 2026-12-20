"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { App, ConfigProvider } from "antd";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { configureApiAuth } from "@/lib/api/client";
import { getAntdTheme } from "@/theme/antd-theme";
import type { OrbitflowColorMode } from "@/theme/tokens";

interface AppProvidersProps {
  children: ReactNode;
  colorMode?: OrbitflowColorMode;
}

export function AppProviders({
  children,
  colorMode = "light",
}: AppProvidersProps) {
  useEffect(() => {
    configureApiAuth({
      onUnauthorized: () => {
        if (window.location.pathname !== "/login") {
          window.location.replace("/login");
        }
      },
    });
  }, []);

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

  return (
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
  );
}
