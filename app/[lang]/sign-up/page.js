import config from "#infra/config.js";
import SignUpForm from "./SignUpForm.js";

const METADATA = new Map([
  [
    "pt",
    {
      // cspell:disable-next-line
      title: "Criar Conta",
      // cspell:disable-next-line
      description: `Crie uma conta para escrever no ${config.appName}.`,
    },
  ],
  [
    "en",
    {
      title: "Sign up",
      description: `Create an account to write on ${config.appName}.`,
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

export default async function SignUpPage({ params }) {
  const { lang } = await params;

  return <SignUpForm lang={lang} />;
}
