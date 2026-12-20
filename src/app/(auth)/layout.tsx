import type { ReactNode } from "react";
import styles from "./auth.module.css";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className={styles.authPage}>
      <div className={styles.brand}>
        <span className={styles.brandMark}>
          <span />
        </span>
        <span>
          <strong>OrbitFlow</strong>
          <small>Workspace console</small>
        </span>
      </div>
      {children}
    </main>
  );
}
