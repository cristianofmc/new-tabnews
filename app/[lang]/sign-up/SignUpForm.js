"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import config from "#infra/config.js";
import AuthCard from "#components/AuthCard/AuthCard.js";
import LoadingDots from "#components/LoadingDots/LoadingDots.js";
import styles from "#components/Form/Form.module.css";

export default function SignUpForm({ lang }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const fieldRefs = new Map([
    ["username", usernameRef],
    ["email", emailRef],
    ["password", passwordRef],
  ]);

  async function handleSubmit(event) {
    event.preventDefault();
    const requestBody = { username, email, password };
    setFieldErrors({});
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/v1/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (response.status === 201) {
        router.push(`/${lang}/sign-up/activate`);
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
      band="Sign up"
      currentStep="signUp"
      title="Create account"
      lead={`An account for those who write on ${config.appName}. You don't need one to read.`}
      altAction={
        <>
          Already have an account?{" "}
          <Link href={`/${lang}/sign-in`}>Sign in ›</Link>
        </>
      }
    >
      <form className={styles.form} onSubmit={handleSubmit} method="post">
        <div className={styles.field}>
          <label htmlFor="username">Username</label>
          <input
            ref={usernameRef}
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            aria-describedby={
              fieldErrors.username
                ? "username-hint username-error"
                : "username-hint"
            }
            aria-invalid={Boolean(fieldErrors.username)}
            minLength={3}
            maxLength={30}
            required
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (fieldErrors.username) setFieldErrors({});
            }}
          />
          <p id="username-hint">
            3 to 30 characters: letters, numbers or underscores. Shown on your
            posts.
          </p>
          {fieldErrors.username && (
            <p id="username-error" className={styles.error}>
              {fieldErrors.username}
            </p>
          )}
        </div>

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
            autoComplete="new-password"
            aria-describedby={
              fieldErrors.password
                ? "password-hint password-error"
                : "password-hint"
            }
            aria-invalid={Boolean(fieldErrors.password)}
            minLength={8}
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (fieldErrors.password) setFieldErrors({});
            }}
          />
          <p id="password-hint">
            At least 8 characters, with a number and a special character.
          </p>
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

        <div>
          <button
            className={styles.submit}
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? (
              <>
                Creating account <LoadingDots />
              </>
            ) : (
              "Create account"
            )}
          </button>

          <p className={styles.note}>
            After signing up, we&apos;ll email you an activation link.
          </p>
        </div>
      </form>
    </AuthCard>
  );
}
