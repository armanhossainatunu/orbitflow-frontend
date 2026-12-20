import { RegisterForm } from "@/features/auth/components/register-form.client";
import styles from "../auth.module.css";

export default function RegisterPage() {
  return (
    <section className={styles.authCard}>
      <h1>Create your account</h1>
      <p>Start managing organizations and workspaces.</p>
      <div className={styles.cardContent}>
        <RegisterForm />
      </div>
    </section>
  );
}
