import type { Metadata } from "next";

export const metadata: Metadata = {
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

export default function EmailUpdatesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
