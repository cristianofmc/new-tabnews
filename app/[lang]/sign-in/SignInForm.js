"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import config from "#infra/config.js";
import AuthCard from "#components/AuthCard/AuthCard.js";
import LoadingDots from "#components/LoadingDots/LoadingDots.js";
import styles from "#components/Form/Form.module.css";

export default function SignInForm({ lang }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const requestBody = { email, password };
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/v1/sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (response.status === 201) {
        router.push(`/${lang}`);
      } else {
        const responseBody = await response.json();
        setErrorMessage(`${responseBody.message} ${responseBody.action}`);
      }
    } catch {
      setErrorMessage(
        "A connection failure with the server occurred. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      band="Sign in"
      title="Access your account"
      lead={`An account for those who write on ${config.appName}. You don't need one to read.`}
      altAction={
        <>
          Don&apos;t have an account?{" "}
          <Link href={`/${lang}/sign-up`}>Sign up ›</Link>
        </>
      }
    >
      <form className={styles.form} onSubmit={handleSubmit} method="post">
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
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          />
        </div>
        {errorMessage && (
          <p role="alert" className={styles.error}>
            {errorMessage}
          </p>
        )}
        <button className={styles.submit} disabled={isSubmitting} type="submit">
          {isSubmitting ? (
            <>
              Signing in <LoadingDots />
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>
    </AuthCard>
  );
}
