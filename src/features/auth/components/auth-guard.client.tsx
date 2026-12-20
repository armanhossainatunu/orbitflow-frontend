"use client";

import { Skeleton } from "antd";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

export function AuthGuard({ children }: { children: ReactNode }) {
  const [hasAccessToken, setHasAccessToken] = useState<boolean | null>(null);

  useEffect(() => {
    let token: string | null = null;
    try {
      token = window.localStorage.getItem("orbitflow_access_token");
    } catch {
      token = null;
    }

    if (!token) {
      setHasAccessToken(false);
      window.location.replace("/login");
      return;
    }

    setHasAccessToken(true);
  }, []);

  if (hasAccessToken !== true) {
    return <Skeleton active style={{ margin: 24 }} />;
  }

  return children;
}
