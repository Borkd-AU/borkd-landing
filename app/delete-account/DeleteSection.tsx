"use client";

import { useLayoutEffect, useState } from "react";
import { ScrollSmoother } from "@/lib/gsap-scroll";
import { SectionHeading } from "@/components/landing/SectionHeading";
import { DeletionFlow, empty } from "./flow";

const focus = "scroll-mt-32 scroll-mb-24 focus:ring-2 focus:ring-border-accent";
const ring = focus + " focus:ring-offset-2";
const sentence = focus + " focus:ring-offset-4 focus:outline-offset-4";
const link = ring + " text-content-accent underline underline-offset-4";
const control = " block min-h-11 max-w-md cursor-pointer disabled:cursor-default disabled:text-content-secondary aria-disabled:cursor-default";
const secondary = link + control + " text-left disabled:no-underline";
const primary = ring + control + " w-full rounded-full border border-border-accent bg-background-accent px-4 py-3 font-medium text-content-contrast disabled:border-border-muted disabled:bg-background-primary aria-disabled:border-border-muted aria-disabled:bg-background-primary aria-disabled:text-content-secondary";
const field = ring + " block w-full max-w-md rounded-sm border border-border-primary bg-background-primary p-3 aria-invalid:border-2 aria-invalid:border-current";

const email = <a className={link} href="mailto:info@borkd.app">info@borkd.app</a>;
const contact = <a className={link} href="mailto:info@borkd.app">contact us</a>;
const policy = <a className={link} href="/privacy#account-deletion" target="_blank" rel="noopener noreferrer">Privacy Policy</a>;
const warning = (
  <p id="warning">
    This deletes your Borkd account permanently. You cannot undo it. Uninstalling Borkd does not
    delete your account. Some files and records may remain. See our {policy}.
  </p>
);
const instruction = <>If you receive a code, enter it here. If it doesn&apos;t arrive, wait before trying again or {contact}.</>;

function focusAfterRemoval(node: HTMLButtonElement | null) {
  if (!node) return;
  return () => {
    if (node === document.activeElement) document.getElementById("result")?.focus();
  };
}

export function DeleteSection({ url, publicKey }: { url: string; publicKey: string }) {
  const [view, setView] = useState<typeof empty | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [command, setCommand] = useState<{ id: typeof empty.focus }>();
  const [flow] = useState(() => new DeletionFlow(url, publicKey, (next) => {
    if (next.focus) setCommand({ id: next.focus });
    setView(next);
  }));

  useLayoutEffect(() => {
    function exit() {
      setExpanded(false);
      flow.reset();
    }
    exit();
    window.addEventListener("pagehide", exit);
    window.addEventListener("pageshow", flow.schedule);
    document.addEventListener("visibilitychange", flow.schedule);
    return () => {
      window.removeEventListener("pagehide", exit);
      window.removeEventListener("pageshow", flow.schedule);
      document.removeEventListener("visibilitychange", flow.schedule);
      exit();
    };
  }, [flow]);

  useLayoutEffect(() => {
    const id = command?.id;
    if (!id) return;
    const target = document.getElementById(id === "resent" ? "code" : id);
    if (!target) return;
    target.focus({ preventScroll: true });
    const smoother = ScrollSmoother.get();
    // Leave room for the code field above the fixed mobile contents bar.
    const showCode = id === "result" && document.getElementById("code") && matchMedia("(width < 64rem)").matches;
    if (smoother) smoother.scrollTo(target, false, showCode ? "top 128px" : "center center");
    else target.scrollIntoView({ block: showCode ? "start" : "center" });
  }, [command]);

  const { step, phone, code, pending, notice, eligible, retryReady, resendReady } = view ?? empty;
  const sending = pending === "send";
  const working = pending === "verify" || step === "verified";
  const error = (notice === "offline" || notice === "busy") && (
    <p id="notice" tabIndex={-1} className={sentence}>
      {notice === "offline" ? "We couldn't reach Borkd. Check your connection and try again."
        : "This page is busy. Try again later, or delete your account in the app."}
    </p>
  );
  function cancel() {
    setExpanded(false);
    flow.reset(true);
  }

  return (
    <section className="space-y-3 text-base leading-relaxed wrap-anywhere sm:text-lg" aria-busy={sending}>
      <SectionHeading>Delete without the app</SectionHeading>
      {!view ? (
        <p>This page needs JavaScript. You can also delete your account in the app: Settings, Account details, Close account, Delete.</p>
      ) : step === "number" ? (
        <>
          <p>
            Enter the Australian mobile number registered to your Borkd account, starting with 04 or +614.
            Enter the code we text you and confirm permanent deletion. Never send a code to support.
          </p>
          <p>
            This web form accepts Australian mobile numbers only. If your account uses another mobile
            number, delete your account in the app or email {email} for help. We cannot delete your
            account by email.
          </p>
          {warning}
          <label className="block font-medium" htmlFor="phone">Australian mobile number registered to your Borkd account</label>
          {notice === "ended" && <p id="ended">This session ended. Request another text to continue.</p>}
          <input id="phone" type="tel" autoComplete="off" required className={field}
            disabled={sending} value={phone} onChange={event => flow.edit(event.target.value)}
            aria-invalid={notice === "format"} aria-describedby={notice === "format" || notice === "ended" ? notice : undefined} />
          {notice === "format" && <p id="format">Enter an Australian mobile number.</p>}
          {error}
          <button type="button" className={primary} disabled={!phone.trim()} aria-disabled={sending}
            aria-describedby="warning" onClick={() => flow.send()}>Text me a code</button>
          <button type="button" className={secondary} aria-expanded={expanded} aria-controls="help"
            onClick={() => setExpanded(!expanded)}>No access to that number?</button>
          <p id="help" hidden={!expanded}>Without an Australian mobile number you can access, you can&apos;t use this web form. Delete your account in the app or email {email} for help. We cannot delete your account by email.</p>
        </>
      ) : step === "code" || step === "verified" ? (
        <>
          <p id="result" tabIndex={-1} className={sentence}>{instruction}</p>
          <p>Number: {phone}</p>
          <button type="button" className={secondary} disabled={working} onClick={cancel}>Change number</button>
          {warning}
          <p id="instruction">Enter the code to delete your account permanently.</p>
          <label className="block font-medium" htmlFor="code">Code from the SMS</label>
          <input id="code" type="text" inputMode="numeric" autoComplete="one-time-code" required
            className={field} value={code} disabled={!!pending} onChange={event => flow.edit(event.target.value)}
            aria-invalid={notice === "refused"} aria-describedby={notice === "refused" ? "instruction refused" : "instruction"} />
          {notice === "refused" && (
            <p id="refused">We couldn&apos;t verify that code. Check the code or request another text. If this continues, contact us at {email}.</p>
          )}
          {notice === "offline" && !view.resendError && error}
          <div id="working" role="status" tabIndex={-1} className={sentence + " empty:hidden"}>
            {working && (pending === "verify" ? "Checking your code." : "Deleting your account. Keep this page open.")}
          </div>
          <button type="button" className={primary} disabled={!!pending || !code.trim()}
            aria-describedby="warning" onClick={() => flow.confirm()}>Delete my account permanently</button>
          <div className="pt-3">
            {view.resendError && error}
            <button type="button" className={secondary} disabled={working || (!sending && !resendReady)}
              aria-disabled={sending} onClick={() => flow.send()}>Resend code</button>
          </div>
          <button type="button" className={secondary} disabled={working} onClick={cancel}>Cancel</button>
          <span className="sr-only" role="status">{view.focus === "resent" && "If you receive a code, enter it here. If it doesn't arrive, wait before trying again or contact us."}</span>
        </>
      ) : (
        <>
          <p id="result" className={sentence} tabIndex={-1}>
            {step === "deleted" && <>Your account is deleted. Some photos, videos and files may still be available. We may keep some records. See our {policy}.</>}
            {step === "started" && "Deletion started. We can't confirm completion yet."}
            {step === "venue" && <>Deletion didn&apos;t start. A retained map place is assigned to your account. You can&apos;t delete your account while it&apos;s assigned to you. For help, email {email}.</>}
            {step === "uncertain" && <>We couldn&apos;t confirm deletion. If your request reached us, your account may already be deleted. Try again if available or {contact}.</>}
          </p>
          {step === "started" && eligible && <p>This page checks again while it stays open.</p>}
          {step === "uncertain" && eligible && (
            <button type="button" className={primary} disabled={!pending && !retryReady}
              aria-disabled={!!pending} onClick={() => flow.retry()}
              ref={focusAfterRemoval}>Try again</button>
          )}
        </>
      )}
    </section>
  );
}
