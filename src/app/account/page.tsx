import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountPage } from "@/features/account";
import { getAccountContext } from "@/features/account/server/account-context";

export const metadata: Metadata = {
  title: "Account & security | Looma One",
  description: "Manage your Looma One profile, password, two-step verification and subscription.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AccountRoute() {
  const context = await getAccountContext();

  if (context.status === "anonymous") redirect("/login?next=/account");
  if (context.status === "mfa_required") redirect("/login?mfa=1&next=/account");
  if (context.status === "unconfigured") return <AccountPage profile={null} />;

  return <AccountPage profile={context.profile} />;
}
