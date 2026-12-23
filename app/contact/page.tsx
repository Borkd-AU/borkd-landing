import type { Metadata } from "next";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { RevealScope } from "@/components/landing/RevealScope";
import { RevealHeading } from "@/components/landing/RevealHeading";
import { BigLinkRow } from "@/components/landing/BigLinkRow";

export const metadata: Metadata = {
  title: "Contact — Borkd",
  description: "Reach the Borkd team — for venues, partnerships, and general queries.",
};

export default function ContactPage() {
  return (
    <>
      <main className="bg-background-brand text-content-primary">
        <div className="mx-auto w-full max-w-[820px] px-6 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
          <RevealScope>
            <section className="grid items-end gap-6 sm:grid-cols-2 sm:gap-12">
              <div className="space-y-6">
                <p
                  data-reveal
                  className="font-display text-sm uppercase tracking-widest text-content-accent/80"
                >
                  <span className="borkd-emoji-word" data-emoji="👋">Say hi</span>
                </p>
                {/* Intentional 2-line break: "Drop us" / "a line." reads
                    as deliberate display typography. Letting clamp+wrap
                    decide produced an awkward "Drop us a / line." with
                    one orphaned word. <br/> survives SplitText's chars+
                    words split as a literal line break. */}
                <RevealHeading
                  as="h1"
                  className="leading-[1.02] tracking-tight text-content-brand text-[clamp(40px,8vw,88px)]"
                >
                  {/* Trailing space before <br /> is invisible (collapses at
                      line end) but keeps SplitText's aria-label readable:
                      textContent becomes "Drop us a line." not "Drop usa line."
                      GSAP SplitText derives aria-label from textContent, and a
                      <br /> contributes no character. */}
                  Drop us{" "}
                  <br />
                  <span className="borkd-emoji-word" data-emoji="✉️">a line.</span>
                </RevealHeading>
              </div>
              <p
                data-reveal
                className="max-w-md text-lg leading-relaxed text-content-primary/85 sm:text-xl"
              >
                We&rsquo;re a small Sydney team. We read everything that
                lands in our inbox and aim to come back within a couple of
                working days &mdash; usually faster.
              </p>
            </section>

            {/* Big-link list — replaces the card grid pattern. Each row is a
                full-width inbox link; hovering the row reveals an arrow and
                shifts the headline right. */}
            <section data-reveal className="mt-12 sm:mt-20">
              <div className="mb-8 flex items-baseline justify-between sm:mb-10">
                <h2
                  className="tracking-tight text-content-brand text-[clamp(20px,2.5vw,28px)]"
                  style={{ fontVariationSettings: "'opsz' 14" }}
                >
                  Pick the right inbox
                </h2>
                <span className="font-display text-xs uppercase tracking-widest text-content-primary/50 sm:text-sm">
                  Three&nbsp;ways
                </span>
              </div>

              <div className="flex flex-col">
                <BigLinkRow
                  eyebrow="General"
                  href="mailto:info@borkd.app"
                  description={
                    <>
                      Questions, what we&rsquo;re building, or just
                      to say hello.
                    </>
                  }
                >
                  info@borkd.app
                </BigLinkRow>
                <BigLinkRow
                  eyebrow="Venues"
                  href="mailto:info@borkd.app?subject=Borkd%20%E2%80%94%20venue%20interest"
                  description={
                    <>
                      Cafes, parks and beaches that genuinely welcome
                      dogs. Same inbox &mdash; flag the subject.
                    </>
                  }
                >
                  Venues &amp; partnerships
                </BigLinkRow>
                <BigLinkRow
                  eyebrow="Press"
                  href="mailto:info@borkd.app?subject=Borkd%20%E2%80%94%20press"
                  description={
                    <>
                      Writing about us or dog culture in Sydney? Tell us what
                      you&rsquo;re on and when.
                    </>
                  }
                >
                  Press &amp; media
                </BigLinkRow>
              </div>
            </section>

            {/* Footer line — collapses the old "Where we are" section into
                one editorial sign-off. Centered, large, italic-display
                accent on the city name. */}
            <section
              data-reveal
              className="mt-20 flex flex-col items-center gap-3 text-center sm:mt-28"
            >
              <p className="font-display text-xs uppercase tracking-widest text-content-primary/50 sm:text-sm">
                Built in
              </p>
              <p
                className="tracking-tight text-content-brand text-[clamp(32px,5vw,48px)]"
                style={{ fontVariationSettings: "'opsz' 14" }}
              >
                <em className="borkd-emoji-word font-display italic" data-emoji="🦘">Sydney</em>, AU
              </p>
              <p className="max-w-md text-sm leading-relaxed text-content-primary/70 sm:text-base">
                No office to drop in to yet &mdash; mail us at the addresses
                above and we&rsquo;ll come back as fast as we can.
              </p>
            </section>
          </RevealScope>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
