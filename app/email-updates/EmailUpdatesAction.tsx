"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  EmailUpdatesFlow,
  type EmailUpdatesMode,
  type EmailUpdatesView,
  initialView,
} from "./flow";

const linkClass =
  "text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2";

const statusFocusClass =
  "focus:ring-2 focus:ring-border-accent focus:ring-offset-4 focus:outline-offset-4";

const primaryButtonClass =
  "block min-h-11 w-full max-w-md cursor-pointer rounded-full border border-border-accent bg-background-accent px-6 py-3 text-base font-medium text-content-contrast transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2 disabled:cursor-default disabled:border-border-muted disabled:bg-background-primary disabled:text-content-secondary disabled:opacity-100";

interface Props {
  mode: EmailUpdatesMode;
  url: string;
  publicKey: string;
}

export function EmailUpdatesAction({ mode, url, publicKey }: Props) {
  const [view, setView] = useState<EmailUpdatesView | null>(null);
  const resultRef = useRef<HTMLParagraphElement | null>(null);
  const [flow] = useState(
    () => new EmailUpdatesFlow(mode, url, publicKey, (next) => setView(next)),
  );

  useEffect(() => {
    const scrub = () => {
      if (window.location.hash || window.location.search) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    };
    flow.init(window.location.hash, scrub);

    const onPageHide = () => flow.dispose();
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
    };
  }, [flow]);

  const current = view ?? initialView;
  const isConfirm = mode === "confirm";

  useEffect(() => {
    if (
      current.step === "confirmed" ||
      current.step === "off" ||
      current.step === "invalid" ||
      current.step === "error"
    ) {
      resultRef.current?.focus({ preventScroll: true });
    }
  }, [current.step]);

  return (
    <main className="min-h-[80vh] bg-background-primary text-content-primary">
      <div className="mx-auto w-full max-w-[820px] px-6 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
        <article className="space-y-8">
          <header className="space-y-3">
            <h1 className="leading-tight tracking-tight text-content-brand text-[clamp(32px,5vw,48px)]">
              {isConfirm
                ? "Confirm email updates"
                : "Unsubscribe from email updates"}
            </h1>
            <p className="text-sm text-content-secondary">
              Borkd · Park Bench Labs Pty Ltd (Sydney, Australia)
            </p>
          </header>

          {!view || current.step === "loading" ? (
            <section className="space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                {isConfirm
                  ? "JavaScript is required to confirm your email updates on this page."
                  : "JavaScript is required to unsubscribe on this page. You can also turn off email updates in the Borkd app under Settings."}
              </p>
            </section>
          ) : current.step === "ready" ? (
            <section
              className="space-y-6 text-base leading-relaxed sm:text-lg"
              aria-busy={current.pending}
            >
              <p>
                {isConfirm
                  ? "Select the button below to confirm that you want to receive Borkd email updates. You do not need to sign in."
                  : "Select the button below to turn off Borkd email updates and delete your saved email address. You do not need to sign in."}
              </p>
              <button
                type="button"
                className={primaryButtonClass}
                disabled={current.pending}
                onClick={() => void flow.submit()}
              >
                {current.pending
                  ? isConfirm
                    ? "Confirming..."
                    : "Unsubscribing..."
                  : isConfirm
                    ? "Confirm email updates"
                    : "Unsubscribe"}
              </button>
            </section>
          ) : current.step === "confirmed" ? (
            <section className="space-y-4 text-base leading-relaxed sm:text-lg">
              <p
                ref={resultRef}
                tabIndex={-1}
                role="status"
                className={`font-medium text-content-positive ${statusFocusClass}`}
              >
                Your email address is confirmed. You will receive Borkd email
                updates.
              </p>
              <p className="text-content-secondary">
                You can turn off email updates at any time in the Borkd app
                under Settings, or by using the unsubscribe link in any update
                email.
              </p>
            </section>
          ) : current.step === "off" ? (
            <section className="space-y-4 text-base leading-relaxed sm:text-lg">
              <p
                ref={resultRef}
                tabIndex={-1}
                role="status"
                className={`font-medium text-content-positive ${statusFocusClass}`}
              >
                You have been unsubscribed from Borkd email updates.
              </p>
              <p className="text-content-secondary">
                You can turn email updates back on at any time in the Borkd app
                under Settings.
              </p>
            </section>
          ) : current.step === "invalid" ? (
            <section className="space-y-4 text-base leading-relaxed sm:text-lg">
              <p
                ref={resultRef}
                tabIndex={-1}
                role="status"
                className={`font-medium text-content-negative ${statusFocusClass}`}
              >
                {isConfirm
                  ? "This confirmation link is not valid."
                  : "This unsubscribe link is not valid."}
              </p>
              <p>
                {isConfirm
                  ? "Open the Borkd app and go to Settings to request a new confirmation email."
                  : "Open the Borkd app and go to Settings to turn off email updates."}
              </p>
            </section>
          ) : (
            <section
              className="space-y-6 text-base leading-relaxed sm:text-lg"
              aria-busy={current.pending}
            >
              <p
                ref={resultRef}
                tabIndex={-1}
                role="status"
                className={`font-medium text-content-negative ${statusFocusClass}`}
              >
                {isConfirm
                  ? "We could not confirm your email right now. Check your connection and try again."
                  : "We could not complete your unsubscribe request right now. Check your connection and try again."}
              </p>
              <button
                type="button"
                className={primaryButtonClass}
                disabled={current.pending}
                onClick={() => void flow.submit()}
              >
                {current.pending ? "Trying again..." : "Try again"}
              </button>
            </section>
          )}

          <footer className="border-t border-border-muted pt-6 text-sm text-content-secondary">
            <p>
              Questions? Email{" "}
              <a href="mailto:info@borkd.app" className={linkClass}>
                info@borkd.app
              </a>{" "}
              or read our{" "}
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
              .
            </p>
          </footer>
        </article>
      </div>
    </main>
  );
}
