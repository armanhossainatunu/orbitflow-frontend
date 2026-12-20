"use client";

import { Skeleton } from "antd";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    let hasAccessToken = false;
    try {
      hasAccessToken = Boolean(
        window.localStorage.getItem("orbitflow_access_token"),
      );
    } catch {
      hasAccessToken = false;
    }

    router.replace(hasAccessToken ? "/dashboard" : "/login");
  }, [router]);

  return <Skeleton active style={{ margin: 24 }} />;
}
