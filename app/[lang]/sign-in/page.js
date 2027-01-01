import config from "#infra/config.js";
import Notice from "#components/Notice/Notice.js";
import SignInForm from "./SignInForm.js";

const METADATA = new Map([
  [
    "pt",
    {
      // cspell:disable-next-line
      title: "Entrar",
      // cspell:disable-next-line
      description: `Entre na sua conta para escrever no ${config.appName}.`,
    },
  ],
  [
    "en",
    {
      title: "Sign in",
      description: `Sign in to your account to write on ${config.appName}.`,
    },
  ],
]);

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { title, description } = METADATA.get(lang);

  return {
    title: { absolute: `${title} · ${config.appName}` },
    description,
  };
}

export default async function SignInPage({ params, searchParams }) {
  const { lang } = await params;
  const { activated } = await searchParams;

  return (
    <>
      {activated === "1" && (
        <Notice>Your account is active. Sign in to continue.</Notice>
      )}
      <SignInForm lang={lang} />
    </>
  );
}
