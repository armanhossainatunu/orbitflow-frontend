import type { ReactNode } from "react";
import { SettingsShell } from "@/components/layout";

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return <SettingsShell>{children}</SettingsShell>;
}
