import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ReadingShell } from "@/components/landing/ReadingShell";
import { RevealHeading } from "@/components/landing/RevealHeading";
import { SectionHeading } from "@/components/landing/SectionHeading";

export const metadata: Metadata = {
  title: "Terms of Service — Borkd",
  description:
    "Terms of Service for the Borkd website and mobile app.",
  alternates: { canonical: "https://borkd.app/terms" },
};

export default function TermsPage() {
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
                  Terms of Service
                </RevealHeading>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Effective date:</strong> 23 December 2026
                </p>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Version:</strong> 2026-12-23
                </p>
              </header>

            <p className="text-base leading-relaxed text-content-primary sm:text-lg">
              These Terms of Service (&ldquo;Terms&rdquo;) govern the Borkd
              service, including the Borkd website at borkd.app and the Borkd
              mobile app on iOS and Android. For the iOS app, Apple&rsquo;s
              Standard Licensed Application End User License Agreement applies
              to the app licence. Our service rules continue to apply when you
              use Borkd. The in-app EULA link (/legal/eula) opens these Terms.
              You agree to these Terms for the app when you accept them in the app.
              If you only use the website, you agree to them for the website
              only.
            </p>
            <p className="text-base leading-relaxed sm:text-lg">
              If you do not agree, please do not use Borkd.
            </p>

            <section className="space-y-3">
              <SectionHeading>Who we are</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                Park Bench Labs Pty Ltd (ABN 39 696 477 755) operates Borkd
                from Sydney, Australia. You can reach us at{" "}
                <a
                  href="mailto:info@borkd.app"
                  className="text-content-accent underline underline-offset-4"
                >
                  info@borkd.app
                </a>
                . In these Terms, &ldquo;Borkd&rdquo;, &ldquo;we&rdquo; and
                &ldquo;us&rdquo; mean Park Bench Labs Pty Ltd.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>What Borkd is</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                Borkd is a community-driven map for dog owners. The website
                lets you learn about Borkd. In the app,
                you can find dog-friendly venues, create profiles
                for yourself and your dogs, keep private Dog Care records and
                reminders (with weekly recaps), and contribute information to
                the community. Dog Care does not give veterinary advice; always
                check every date with your vet or the product pack. A reminder
                can be late or can fail. Do not rely on reminders alone.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Eligibility</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                You must be at least 16 years old to use Borkd, or the
                minimum age required in your country for online services,
                whichever is greater.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Your account</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                To use the Borkd app, create an account using your mobile
                number and a sign-in code sent by text message. During sign-up,
                the app checks that you are 16 or older. You agree to:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                <li>Provide accurate information.</li>
                <li>Keep your login details confidential.</li>
                <li>
                  Notify us at{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className="text-content-accent underline underline-offset-4"
                  >
                    info@borkd.app
                  </a>{" "}
                  if you suspect unauthorised use of your account.
                </li>
              </ul>
              <p className="text-base leading-relaxed sm:text-lg">
                You are responsible for activity on your account.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>User content</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                In the app, you can submit profiles, dog profiles, posts,
                pawprints, photos, videos, comments, lists, place suggestions,
                hazard reports, and similar contributions (&ldquo;User Content&rdquo;).
                Videos may include sound.
              </p>
              <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                <li>You retain ownership of your User Content.</li>
                <li>
                  By submitting User Content, you grant Borkd a worldwide,
                  non-exclusive, royalty-free licence to host, display,
                  reproduce, modify (for formatting and moderation), and
                  distribute that content in connection with operating and
                  improving Borkd. Improving Borkd includes building, testing
                  and training the systems behind Borkd&rsquo;s own features. We
                  do not use your Dog Care records or files to train these
                  systems.
                </li>
                <li>
                  We need your separate permission before we feature your User
                  Content on our website, in app store listings or in
                  advertising. We never use private Dog Care records or files
                  for promotion. We also need your separate permission before we
                  give or license your User Content to another company for its
                  own use, including to train an artificial intelligence or
                  machine-learning model. We do not sell your personal
                  information.
                </li>
                <li>
                  Only submit material you have the right to share, including
                  any audio and contact details. You confirm that your content
                  does not infringe anyone else&rsquo;s rights.
                </li>
                <li>
                  You are responsible for the User Content you submit.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <SectionHeading>Acceptable use</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                Borkd has zero tolerance for objectionable content and abusive
                users.
              </p>
              <p className="text-base leading-relaxed sm:text-lg">
                You agree not to:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                <li>
                  Submit content that is illegal, abusive, harassing,
                  threatening, hateful, discriminatory, defamatory, deceptive,
                  or that infringes others&rsquo; rights.
                </li>
                <li>Submit content that is sexually explicit.</li>
                <li>
                  Submit content that sexualises, exploits or endangers children
                  in any way. This includes child sexual abuse material.
                </li>
                <li>
                  Submit content that shows or promotes violence, terrorism,
                  self-harm or cruelty to animals.
                </li>
                <li>
                  Harass, stalk or threaten other users, venue staff or other
                  people you meet through Borkd.
                </li>
                <li>
                  Submit pins or reviews that you know to be inaccurate, with
                  intent to mislead.
                </li>
                <li>Spam other users or collect their personal information.</li>
                <li>
                  Scrape or copy Borkd content or data in bulk by any method
                  without our written permission, including to build a database
                  or to train an artificial intelligence or machine-learning
                  model.
                </li>
                <li>
                  Attempt to interfere with, reverse-engineer, or compromise
                  our systems.
                </li>
                <li>Impersonate another person, business, or venue.</li>
              </ul>
              <p className="text-base leading-relaxed sm:text-lg">
                We may use automated filtering to block certain words or phrases
                in public text fields (such as captions, comments, profile and
                dog details, and lists). We may remove posts or comments, expire
                hazard warnings early, or suspend or close accounts that violate
                these rules or raise safety or legal concerns.
              </p>
              <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                <li>
                  You can report posts, pawprints, comments, users, and active
                  hazard warnings in the app. You can also email{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className="text-content-accent underline underline-offset-4"
                  >
                    info@borkd.app
                  </a>{" "}
                  with the subject &ldquo;Safety report&rdquo;. Tell us where
                  the content is. Do not copy or send the content itself, and
                  never copy or send suspected child abuse material. We review
                  every report, and we aim to act within 24 hours. In Australia,
                  you can also complain to the eSafety Commissioner at{" "}
                  <a
                    href="https://www.esafety.gov.au"
                    className="text-content-accent underline underline-offset-4"
                  >
                    esafety.gov.au
                  </a>
                  . If a person is in immediate danger, call 000 first.
                </li>
                <li>
                  You can block another user in the app. Blocking hides that
                  user&apos;s content from you except for hazard warnings on
                  the map. These warnings don&apos;t show who added them.
                </li>
              </ul>
              <p className="text-base leading-relaxed sm:text-lg">
                We record the account that submits each report. We do not name
                the reporter to other members. Active hazard locations and
                categories remain visible on the map even between blocked
                accounts.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Information accuracy</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                Borkd is built on community contributions. We work hard to
                keep information accurate and current, but we cannot
                guarantee that every pin, review, or detail is correct or up
                to date. Borkd also writes &ldquo;About this spot&rdquo; place
                summaries with AI from public listings. A person does not read
                every summary, and summaries can be wrong or out of date.
                Members add hazard warnings, and we do not check them before
                they show. A warning can be wrong, and a place with no warning
                can still be unsafe. Always
                verify directly with venues or councils for things that matter to
                your dog&rsquo;s safety, and follow posted signs.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Events</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                Events listed in Borkd are created only by Borkd
                and linked to an existing place on the map. Borkd
                does not offer in-app RSVPs, attendee lists or
                ticket sales. Each listing names the host running
                the event, supported by Borkd.
              </p>
              <p className="text-base leading-relaxed sm:text-lg">
                You are responsible for your dog at all times.
                Follow the venue and dog rules for the event. On
                hot days, the host checks for shade and may start
                earlier or cancel. Check the host&rsquo;s update
                channel before you leave in case plans change.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Intellectual property</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                The Borkd brand, name, logo, illustrations, design, and
                software are owned by Borkd. You may not copy, modify, or
                distribute them without our written permission.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>End-user licence (EULA)</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                These Terms govern the Borkd service. For the iOS app,
                Apple&rsquo;s Standard Licensed Application End User License
                Agreement applies to the app licence. Our service rules continue
                to apply when you use Borkd. The in-app EULA link opens these
                Terms.
              </p>
              <p className="text-base leading-relaxed sm:text-lg">
                For the Android app, we grant you a limited, non-exclusive,
                non-transferable, revocable licence to use the Borkd app on
                devices you own or control for personal, non-commercial
                purposes.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Third-party services</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                Borkd uses third-party services to operate (for example,
                mapping providers, hosting providers, and email tools). These
                services have their own terms and privacy policies. Our{" "}
                <Link
                  href="/privacy"
                  className="text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2"
                >
                  Privacy Policy
                </Link>{" "}
                names them.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Disclaimers</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                You have rights under the Australian Consumer Law that we cannot
                exclude, and these Terms do not exclude them. Apart from those
                rights, and to the fullest extent permitted by law, we provide
                Borkd &ldquo;as is&rdquo; and do not promise that it is always
                available, complete or free of errors.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Limitation of liability</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                To the fullest extent permitted by law, Borkd will not be
                liable for any indirect, incidental, special, consequential,
                or punitive damages arising from your use of Borkd, even if
                we were advised of the possibility of such damages.
              </p>
              <p className="text-base leading-relaxed sm:text-lg">
                Nothing in these Terms limits or excludes liability that
                cannot be limited or excluded under applicable law
                (including, in Australia, consumer guarantees under the
                Australian Consumer Law).
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Account deletion &amp; termination</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                To delete your account in the app, go to Settings → Account
                details → Close account → Delete. You can also request deletion
                without reinstalling the app at{" "}
                <Link
                  href="/delete-account"
                  className="text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2"
                >
                  Delete your account
                </Link>
                . The web form accepts Australian mobile numbers only (starting
                with 04 or +614) and a one-time SMS code. If your account uses
                another mobile number, delete your account in the app or email{" "}
                <a
                  href="mailto:info@borkd.app"
                  className="text-content-accent underline underline-offset-4"
                >
                  info@borkd.app
                </a>{" "}
                for help (we cannot delete your account by email). You cannot
                self-delete while suspended or while a retained map place is
                assigned to your account. If the connection drops, check the
                result before trying again. See our{" "}
                <Link
                  href={{ pathname: "/privacy", hash: "account-deletion" }}
                  className="text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2"
                >
                  Privacy Policy
                </Link>{" "}
                for what happens to your information.
              </p>
              <p className="text-base leading-relaxed sm:text-lg">
                You can stop using Borkd at any time. We may suspend or
                terminate access if you breach these Terms, if the law or a
                person&rsquo;s safety requires it, or if we close Borkd or a
                part of it. You can email{" "}
                <a
                  href="mailto:info@borkd.app"
                  className="text-content-accent underline underline-offset-4"
                >
                  info@borkd.app
                </a>{" "}
                to ask for the reason.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Changes to these Terms</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                We may update these Terms from time to time. If we make
                material changes, we post the updated Terms on this page
                with a new date. When we switch on the updated version in
                the app, the app asks you to accept it. In the app, updated
                Terms apply to you when you accept them in the app. Until
                then, the Terms that you accepted before continue to apply.
                For the website, the version on this page applies when you
                visit. If you do not agree, you can stop using Borkd and
                delete your account.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Governing law and disputes</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                These Terms are governed by the laws of New South Wales,
                Australia. You or we can bring a claim in the courts of New South Wales.
                You can also use a court or tribunal where you live, if the law
                gives you that right.
              </p>
            </section>

            <section className="space-y-3">
              <SectionHeading>Contact</SectionHeading>
              <p className="text-base leading-relaxed sm:text-lg">
                <a
                  href="mailto:info@borkd.app"
                  className="text-content-accent underline underline-offset-4"
                >
                  info@borkd.app
                </a>
                <br />
                Borkd, Sydney, Australia
              </p>
            </section>
            </article>
          </div>
        </main>
      </ReadingShell>
      <SiteFooter />
    </>
  );
}
