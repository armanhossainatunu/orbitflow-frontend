import { LoginForm } from "@/features/auth/components/login-form.client";
import styles from "../auth.module.css";

export default function LoginPage() {
  return (
    <section className={styles.authCard}>
      <h1>Welcome back</h1>
      <p>Sign in to your OrbitFlow workspace.</p>
      <div className={styles.cardContent}>
        <LoginForm />
      </div>
    </section>
  );
}
