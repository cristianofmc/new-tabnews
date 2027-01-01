"use client";

import { useRef, useState } from "react";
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
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const fieldRefs = new Map([
    ["email", emailRef],
    ["password", passwordRef],
  ]);

  async function handleSubmit(event) {
    event.preventDefault();
    const requestBody = { email, password };
    setFieldErrors({});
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
        return;
      }

      const responseBody = await response.json();
      const message = `${responseBody.message} ${responseBody.action}`;

      if (response.status === 400 && fieldRefs.has(responseBody.key)) {
        setFieldErrors({ [responseBody.key]: message });
        fieldRefs.get(responseBody.key).current?.focus();
      } else {
        setErrorMessage(message);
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
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            aria-invalid={Boolean(fieldErrors.email)}
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (fieldErrors.email) setFieldErrors({});
            }}
          />
          {fieldErrors.email && (
            <p id="email-error" className={styles.error}>
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <input
            ref={passwordRef}
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            aria-describedby={
              fieldErrors.password ? "password-error" : undefined
            }
            aria-invalid={Boolean(fieldErrors.password)}
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (fieldErrors.password) setFieldErrors({});
            }}
          />
          {fieldErrors.password && (
            <p id="password-error" className={styles.error}>
              {fieldErrors.password}
            </p>
          )}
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
