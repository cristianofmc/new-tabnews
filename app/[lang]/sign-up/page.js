"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import config from "#infra/config.js";
import styles from "./page.module.css";

export const metadata = {
  title: { absolute: `Sign up · ${config.appName}` },
};

export default function SignUp() {
  const { lang } = useParams();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const requestBody = { username, email, password };

    const response = await fetch("/api/v1/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });
    if (response.status === 201) {
      router.push(`/${lang}/sign-up/activate`);
    }
  }

  return (
    <section className={styles.card}>
      <div className={styles.band} aria-hidden="true">
        <span className={styles.bandText}>Sign up</span>
      </div>
      <div className={styles.content}>
        <ol className={styles.steps} role="list">
          <li aria-current="step">Sign up</li>
          <li>Activation</li>
          <li>Done</li>
        </ol>

        <h1 className={styles.title}>Create account</h1>
        <p className={styles.lead}>
          An account for those who write on {config.appName}. You don&apos;t
          need one to read.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              aria-describedby="username-hint"
              required
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
              }}
            />
            <p id="username-hint">
              3 to 30 characters: letters, numbers or underscores. Shown on your
              posts.
            </p>
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
              }}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              aria-describedby="password-hint"
              required
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
              }}
            />
            <p id="password-hint">At least 8 characters.</p>
          </div>
          <div>
            <button className={styles.submit} type="submit">
              Create account
            </button>
            <p className={styles.note}>
              After signing up, we&apos;ll email you an activation link.
            </p>
          </div>
        </form>

        <p className={styles.altAction}>
          Already have an account?{" "}
          <Link href={`/${lang}/login`}>Sign in ›</Link>
        </p>
      </div>
    </section>
  );
}
