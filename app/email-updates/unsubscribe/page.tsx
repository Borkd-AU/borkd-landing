import type { Metadata } from "next";
import { connection } from "next/server";
import { EmailUpdatesAction } from "../EmailUpdatesAction";
import { resolvePublicSupabaseConfig } from "../config";

export const metadata: Metadata = {
  title: "Unsubscribe from email updates — Borkd",
  description: "Unsubscribe from optional Borkd email updates.",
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

export default async function UnsubscribeEmailUpdatesPage() {
  await connection();
  const { url, publicKey } = resolvePublicSupabaseConfig(process.env);
  return (
    <EmailUpdatesAction mode="unsubscribe" url={url} publicKey={publicKey} />
  );
}
