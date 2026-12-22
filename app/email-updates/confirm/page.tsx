import type { Metadata } from "next";
import { connection } from "next/server";
import { EmailUpdatesAction } from "../EmailUpdatesAction";
import { resolvePublicSupabaseConfig } from "../config";

export const metadata: Metadata = {
  title: "Confirm email updates — Borkd",
  description: "Confirm your email address for optional Borkd updates.",
  referrer: "no-referrer",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function ConfirmEmailUpdatesPage() {
  await connection();
  const { url, publicKey } = resolvePublicSupabaseConfig(process.env);
  return <EmailUpdatesAction mode="confirm" url={url} publicKey={publicKey} />;
}
