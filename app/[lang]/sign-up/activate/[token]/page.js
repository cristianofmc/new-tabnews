import config from "#infra/config.js";
import ActivateAccount from "./ActivateAccount.js";

export const metadata = {
  title: { absolute: `Activate account · ${config.appName}` },
  description: `Activate your ${config.appName} account.`,
};

export default async function ActivateAccountPage({ params }) {
  const { token } = await params;

  return <ActivateAccount token={token} />;
}
