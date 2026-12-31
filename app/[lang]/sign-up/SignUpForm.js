"use client";

import { useState } from "react";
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
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const requestBody = { username, email, password };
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
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            aria-describedby="username-hint"
            minLength={3}
            maxLength={30}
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
            minLength={8}
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          />
          <p id="password-hint">
            At least 8 characters, with a number and a special character.
          </p>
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
