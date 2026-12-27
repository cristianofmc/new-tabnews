import config from "#infra/config.js";
import AuthCard from "#components/AuthCard/AuthCard.js";

export const metadata = {
  title: { absolute: `Check your email · ${config.appName}` },
};

export default function ActivationPage() {
  return (
    <AuthCard
      band="Sign up"
      currentStep="activation"
      title="Check your email"
      lead="We sent you a link to activate your account. Open it to finish signing up."
    >
      <p>
        Didn&apos;t get it? Look in your spam folder. The link expires in 15
        minutes; if it does, sign up again.
      </p>
    </AuthCard>
  );
}
