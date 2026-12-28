"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthCard from "#components/AuthCard/AuthCard.js";

export default function ActivateAccount({ token }) {
  const [activationStatus, setActivationStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!token) {
      return;
    }

    async function sendActivationRequest() {
      try {
        const response = await fetch(`/api/v1/activations/${token}`, {
          method: "PATCH",
        });

        const activationResponseBody = await response.json();
        if (response.status === 200) {
          setActivationStatus("success");
          return;
        }
        setErrorMessage(
          `${activationResponseBody.message} ${activationResponseBody.action}`,
        );
        setActivationStatus("failure");
      } catch {
        setErrorMessage(
          "A connection failure with the server occurred. Please try again later.",
        );
        setActivationStatus("failure");
      }
    }

    sendActivationRequest();
  }, [token]);

  const screens = new Map([
    [
      "loading",
      {
        currentStep: "activation",
        title: "Activating your account…",
        lead: "This only takes a moment.",
      },
    ],
    [
      "success",
      {
        currentStep: "done",
        title: "Account activated",
        lead: "Your account is ready. You can sign in now.",
        altAction: <Link href="/en/login">Sign in ›</Link>,
      },
    ],
    [
      "failure",
      {
        currentStep: "activation",
        title: "Unable to activate",
        lead: errorMessage,
        altAction: (
          <>
            Already activated? <Link href="/en/login">Sign in ›</Link>
          </>
        ),
      },
    ],
  ]);

  return <AuthCard band="Activate" live {...screens.get(activationStatus)} />;
}
