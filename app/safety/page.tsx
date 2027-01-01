import type { Metadata } from "next";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ReadingShell } from "@/components/landing/ReadingShell";
import { RevealHeading } from "@/components/landing/RevealHeading";
import { SectionHeading } from "@/components/landing/SectionHeading";

export const metadata: Metadata = {
  title: "Safety in Messages — Borkd",
  alternates: { canonical: "https://borkd.app/safety" },
};

const linkClass = "text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2";

export default function SafetyPage() {
  return (
    <>
      <ReadingShell>
        <main className="bg-background-primary text-content-primary">
          <div className="mx-auto w-full max-w-[820px] px-6 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
            <article className="space-y-10">
              <header className="space-y-3">
                <RevealHeading
                  as="h1"
                  className="leading-tight tracking-tight text-content-brand text-[clamp(32px,5vw,48px)]"
                >
                  Safety in Messages
                </RevealHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  <strong>In Australia, call <a href="tel:000" className={linkClass}>000</a> first if anyone is in immediate danger.</strong>
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  People can lie about their identity. Age checks aren’t proof.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Messages aren’t end-to-end encrypted. Anyone with database access can read them. Unsend can’t undo what someone saw or copied.
                </p>
              </header>

              <section className="space-y-3">
                <SectionHeading>Stay safe</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    Leave requests off in settings. Then only members who follow each other can chat.
                  </li>
                  <li>
                    Our filter can miss pornography, violence and self-harm content. Don’t reply to worrying messages. Don’t forward them, open posts shared in them or follow links.
                  </li>
                  <li>
                    Avoid sharing where you’ll be or when you’ll be there with someone you don’t know. Wait until you’ve left before sharing a location.
                  </li>
                  <li>
                    Feeling pressured to meet or share photos or details? Tell someone you trust.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <SectionHeading>Report and block</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    If safe, report the message or chat before blocking. Staff can see a copy, including nearby messages. The app doesn’t tell the other person about the report or who made it, but they may guess.
                  </li>
                  <li>
                    Look for “Report sent”. Check “Your reports” for the result.
                  </li>
                  <li>
                    No confirmation? You can always email <a href="mailto:info@borkd.app?subject=Safety%20report" className={linkClass}>info@borkd.app</a> with the subject “Safety report”. Say where it happened. Never copy or send the material.
                  </li>
                  <li>
                    Blocking stops messages both ways and hides the chat only from you.
                  </li>
                  <li>
                    You can also report a post, comment or member in the app, or by the same email.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <SectionHeading>Complain about Borkd</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  Think we mishandled a report or broke Australia’s online safety codes for messaging or illegal content? Email <a href="mailto:info@borkd.app?subject=Complaint" className={linkClass}>info@borkd.app</a> with the subject “Complaint”. Explain what went wrong without sending the material.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Get help from eSafety</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  Australia’s eSafety Commissioner investigates serious online abuse and illegal or restricted content. It can require removal of some harmful content.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Check <a href="https://www.esafety.gov.au/report" className={linkClass}>eSafety’s reporting steps</a> and choose a complaint form.
                </p>
                {/* Remove this paragraph after 4 January 2027. */}
                <p className="text-base leading-relaxed sm:text-lg">
                  <strong>eSafety can’t take online abuse complaints until 9 am on 4 January 2027. You can still report to Borkd now.</strong>
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Talk to someone any time</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    If you’re 5 to 25, call <a href="https://kidshelpline.com.au/" className={linkClass}>Kids Helpline</a> free on <a href="tel:1800551800" className={linkClass}>1800 55 1800</a> or chat online.
                  </li>
                  <li>
                    Call <a href="https://www.lifeline.org.au/" className={linkClass}>Lifeline</a> on <a href="tel:131114" className={linkClass}>13 11 14</a>.
                  </li>
                </ul>
              </section>
            </article>
          </div>
        </main>
      </ReadingShell>
      <SiteFooter />
    </>
  );
}
