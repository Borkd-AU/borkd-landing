import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ReadingShell } from "@/components/landing/ReadingShell";
import { RevealHeading } from "@/components/landing/RevealHeading";
import { SectionHeading } from "@/components/landing/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy — Borkd",
  description: "How Park Bench Labs Pty Ltd handles personal information on borkd.app and in the Borkd mobile app.",
  alternates: { canonical: "https://borkd.app/privacy" },
};

const linkClass = "text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2";

export default function PrivacyPage() {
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
                  Privacy Policy
                </RevealHeading>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Effective date:</strong> 23 December 2026
                </p>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Version:</strong> 2026-12-23
                </p>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Policy URL:</strong>{" "}
                  <Link href="/privacy" className={linkClass}>https://borkd.app/privacy</Link>
                </p>
              </header>

              <p className="text-base leading-relaxed sm:text-lg">
                This policy applies to the Borkd website at borkd.app, including our earlier website waitlist, and
                the Borkd mobile app on iOS and Android, including pre-release testing where applicable.
                It replaces the notice dated 23 December 2026.
              </p>

              <p className="text-base leading-relaxed sm:text-lg">
                Park Bench Labs Pty Ltd (ABN 39 696 477 755) runs Borkd from Sydney, Australia.
              </p>

              <section className="space-y-3">
                <SectionHeading id="sign-in-and-agreements">1. Sign-in and agreements</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  You sign in with your mobile number and a one-time SMS code sent and checked through
                  Twilio Verify. We store your mobile number with your sign-in record and Borkd profile.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Your device checks whether you are 16 or older. We store only that you passed the age
                  check and when you passed it. Your date of birth is neither sent to us nor stored.
                  If you are under 16, the app blocks sign-up and tries to remove the account. If removal
                  cannot finish, you or your parent or guardian can email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We record the agreement version label and the time you accepted. The app’s{" "}
                  <Link href="/legal/eula" className={linkClass}>/legal/eula</Link>
                  {" "}link opens our <Link href="/terms" className={linkClass}>Terms of Service</Link>.
                  We also record your optional preference to receive Borkd product updates. Phone
                  sign-up does not require an email address; you only enter an email address if you
                  choose to receive optional Borkd product updates by email during sign-up or in
                  Settings. These emails are for Borkd product updates only.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If you request Borkd email updates, we store your email address (one per account),
                  the privacy policy version, the request and confirmation times, whether it is
                  pending confirmation or confirmed, the confirmation link expiry time (24 hours),
                  and scrambled (hashed) confirmation and unsubscribe link tokens. We also keep a
                  short-term request-limit record with your account ID, a scrambled (hashed) copy of
                  the email address and the request time to limit confirmation emails over a
                  one-hour window. Resend sends the confirmation email. Email updates stay off until
                  you confirm your address. A confirmation link expires after 24 hours, but an
                  unconfirmed address is not automatically deleted when the link expires; it remains
                  until you confirm it, turn off email updates in Settings, use the unsubscribe
                  link, delete your account, or we remove expired unconfirmed addresses during
                  periodic manual clean-up. You can turn off email updates and remove your saved
                  email address and subscription record at any time in the app under Settings (which
                  removes it for your account) or by using the unsubscribe link in the confirmation
                  email or any update email (which removes matching subscriptions for that address).
                  Turning off or unsubscribing does not immediately remove the one-hour
                  request-limit record; expired limit entries are removed on later requests or
                  during periodic manual clean-up. Deleting your account removes your email-updates
                  address, subscription record, links and request-limit records. This is separate
                  from our earlier website waitlist.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="what-you-share">2. What you share</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We store your first and last names, display name, username and dog profiles. You
                  need to enter a name for at least one dog. We also store your posts, pawprints,
                  photos, videos and any sound in them, comments, lists, saved places,
                  reactions, place suggestions, hazard reports, answers on hazard warnings, other reports, follows
                  and blocks.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We process place and member searches on our servers. Recent searches are kept on
                  your device. When you look up a place to tag, its search text can appear in
                  request logs linked to your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Accounts are public unless you turn on Private account in Settings, under Privacy. When you
                  switch to a private account, existing followers can still see your posts, pawprints and
                  public lists in the app. New followers need your approval. With a private account, other
                  members can still see your name, username and profile photo, your dogs’ names and photos,
                  and your comments on other people’s posts.
                  Your profile also shows how many members follow you, how many you follow, and your post and
                  pawprint counts.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use follow and block relationships to decide which posts you can see. Your
                  selected dogs’ likes, dislikes and needs can affect the order of place results.
                  We choose Discover posts with your selected dog’s likes and needs, your saved
                  places, your reactions and nearby places. We store the coordinates of places you
                  suggest with your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Anyone with a photo’s public link can open it without a Borkd account. Making your account
                  private, blocking someone, or having a post hidden does not turn a photo’s link off. Hiding
                  is not deleting. A photo file marked for deletion stays in storage until it is removed
                  during clean-up, and its public link can still work.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Your blocked-users list can still show accounts you blocked while those accounts are active.
                  We store your account ID with the reports you send. Other members, including the person you
                  reported, are not shown who sent it.
                </p>
                <h3 className="text-xl tracking-tight text-content-brand sm:text-2xl">
                  Dog Care
                </h3>
                <p className="text-base leading-relaxed sm:text-lg">
                  Dog Care is private to your Borkd account and does not appear on your public profile.
                  The app does not show it to other members. People who run or host Borkd can read
                  Dog Care information when needed to support or protect the service.
                  If you use Dog Care, we store the records you enter for your dogs (vaccines, treatments,
                  vet visits, weight and documents), details (microchip and registration numbers,
                  registration and desexing dates, vet and after-hours vet names and phone numbers,
                  insurer, policy number and claims phone, and emergency contact name and phone),
                  reminders, and files you upload privately. If you track supplies, we store the item,
                  supplier and order reference you enter, your delivery or reorder schedule and the
                  dates you mark deliveries as received. Borkd does not take payment for these orders.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We store the vet, insurer and emergency contacts you enter with your private dog
                  details. A call opens your phone app with the selected number. Dog care accepts
                  JPEG and PDF files up to 10 MB each. Unlinked uploads become eligible for clean-up
                  after 24 hours.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We also store your device timezone and separate notification preferences so reminders
                  and weekly recaps run on your local date. Care and recap notifications are sent
                  only if you turn them on, and the notification text does not include reminder details.
                  Your weekly recap uses your posts, pawprints, saved places and
                  care dates. Our combined Dog care counts omit account IDs. Builds before Build 47
                  can send feature events linked to your account. From Build 47, we send usage
                  events to Statsig only with your permission and without your account ID.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="location-and-hazards">3. Location and hazards</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We require your postcode at sign-up and use it as an approximate location. With
                  your permission, we can use your current location while you use the app and send
                  coordinates to our servers for nearby results. We do not collect your location in
                  the background. A place you select for a post or pawprint can appear with it.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We store the exact spot you mark, the hazard category and any hazard type you
                  type in, with your account ID. Other members do not see a hazard type you type
                  in. Older app versions allow notes and photos on hazard reports. Newer versions do
                  not. Borkd stores notes with the report and photos separately. The map shows neither to
                  other members. Section 6 explains photo clean-up. Other signed-in members can see
                  the spot and category on the map, even if your account is private or you have blocked
                  them. Other members are not shown who submitted the report, and the map does not
                  show your account name. Members can report a problem with an active hazard warning.
                  Warnings can appear for up to 14 days, or less if an operator expires the warning
                  early or suspends the reporter’s account. In Build 47 and later, you can remove
                  your own warning from the map at any time, and other members can answer “Still
                  there” or “No longer there” on some warnings. Two consecutive “No longer there”
                  answers from different members can remove a warning early, and we show only the
                  count while keeping answers linked to accounts for up to 30 days or until account
                  deletion, whichever comes first. Removal or expiry takes the warning off the map
                  and leaves the report on file until account deletion.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="diagnostics-analytics-and-notifications">4. Diagnostics, analytics, and notifications</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    <strong>Advertising and tracking.</strong> Borkd does not currently contain
                    third-party ads or paid placements.
                    We do not sell personal information or track you across other companies’ apps or
                    websites. The iOS app declares tracking off, and the Android app does not use the
                    Android Advertising ID.
                  </li>
                  <li>
                    <strong>Error monitoring.</strong> When error reporting is enabled, we send
                    Sentry filtered reports of JavaScript errors, including fatal errors, and of
                    place photos that fail to load. A report includes the time, a random ID for
                    that error, the app and operating system versions and an error code. It can
                    also include code locations and up to ten earlier error codes or, for a photo,
                    the platform, failure code, reason and number of tries. Sentry sees your IP
                    address when it receives a report. We remove account IDs, original messages, URLs and
                    attachments and instruct the SDK to disable IP inference. We disable native
                    crash reporting, performance tracing, profiling and replays in Sentry. Other
                    SDKs can collect their own diagnostics as described below.
                  </li>
                  <li>
                    <strong>Optional usage data.</strong> From Build 47, sharing with Statsig is
                    off by default. If you see the agreement screen after signing in, you can
                    choose whether to share usage data there. You can also choose in Settings →
                    Privacy. We save your choice for this account on this phone. We send usage data
                    to Statsig, provided by Amplitude, Inc. in the United States, only if you tick
                    “Share usage data (optional)” and select “Continue” on the agreement screen or
                    choose “Yes, share” under Share usage data in Settings → Privacy. We use it to see how well
                    features work. After you agree, your phone creates a random ID. We send that ID,
                    a random session ID and the name and version of the Statsig software. We do not
                    send Statsig your Borkd account ID, name or mobile number. Statsig sees your IP
                    address and can estimate your country from it. We also send the name and time of
                    selected actions, such as saving a Dog Care record, and a few preset details
                    about each action. We do not send your care notes or file contents to Statsig.
                    You can use the same features, including Dog Care, with sharing off. To stop
                    future sharing for this account on this phone, turn off Share usage data in
                    Settings → Privacy. Turning sharing off does not erase information Statsig
                    already received. The app deletes the random ID from your phone when you turn
                    sharing off, sign out or delete your account in the app. If you turn sharing
                    back on, the app creates a new ID. Events with the same ID can be linked to each
                    other. We do not store that ID on our servers, so we cannot look up those events
                    using your Borkd account ID alone. Statsig’s terms allow it to keep the data for
                    as long as needed to provide, support and improve its services. Builds before Build 47
                    do not have this choice. They can send installation and app details before
                    sign-in, link them to your account after sign-in and send usage data, including
                    feature checks. We use data from those builds to roll out features and measure
                    how they work.
                  </li>
                  <li>
                    <strong>Push notifications.</strong> If you enable notifications, we use your device’s
                    push token to send community, app, and optional Dog Care or weekly recap
                    notifications directly through Apple Push Notification service (APNs) on iOS and
                    Firebase Cloud Messaging (FCM) on Android. On Android, Firebase can create an
                    app installation identifier for messaging. If you turn on notifications, we
                    associate the delivery token with your account. Care alerts use general wording
                    and a notification reference.
                  </li>
                  <li>
                    <strong>App stores and pre-release testing.</strong> Apple, through the App Store
                    and TestFlight, and Google, through Google Play, may collect crash logs, installation
                    diagnostics and feedback under their own privacy policies. We use the platform
                    diagnostics we receive only to fix bugs and improve Borkd.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <SectionHeading id="companies-that-receive-information">5. Companies that receive information</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  The following companies receive information to provide the services described
                  here. Some companies may also use information for their own purposes. We do not
                  sell personal information or share it for advertising or data brokerage.
                </p>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li><strong>Supabase (Sydney, Australia database region)</strong> hosts our
                    account, community, dog care, file, location and request data, including logs
                    that can contain search text. Supabase says it stores platform logs in the
                    European Union.</li>
                  <li><strong>Twilio (United States)</strong> sends and checks one-time SMS codes through
                    Twilio Verify. Twilio may also use your mobile number and SMS records to operate
                    and bill for its services, protect its systems, train tools to detect abuse,
                    help carriers and authorities fight fraud, meet legal obligations, analyse and
                    forecast its business, and develop and improve its products. It may also turn
                    these records into anonymous statistics. Twilio independently decides how to
                    use this information for those additional purposes under its Data Protection
                    Addendum.</li>
                  <li><strong>Mapbox (United States)</strong> receives requests for map tiles for
                    the area you view. Each request includes your IP address. We disable Mapbox
                    location telemetry in the app.</li>
                  <li><strong>Google (United States)</strong> provides place photos through Google Places,
                    directions through Google Maps, app distribution through Google Play and push delivery
                    through Firebase Cloud Messaging. When we request a place photo, Google Places
                    receives the place ID. When your iPhone requests a Google place photo directly,
                    Google receives the place ID and sees your IP address. Borkd sends its app key
                    without your name, mobile number or Borkd account ID. Google’s iPhone software
                    declares an unlinked device ID for analytics and app functions. Google and its
                    affiliates may use and retain request data to provide and improve Google
                    products and services under Google’s Privacy Policy. On Android, the Google Places SDK can also collect your IP address, an
                    app-specific identifier, usage and request details, device information and crash
                    diagnostics to operate and improve Google services.</li>
                  <li><strong>Apple (United States)</strong> provides app distribution through the App Store,
                    directions through Apple Maps and push delivery through APNs.</li>
                  <li><strong>Sentry (United States)</strong> handles error diagnostics.</li>
                  <li><strong>Amplitude, Inc. (United States)</strong> provides Statsig for optional
                    product analytics. Builds before Build 47 also use Statsig for feature flags,
                    without this choice.</li>
                  <li><strong>Vercel (United States)</strong> hosts the website, the web deletion form and
                    our team’s admin site.</li>
                  <li><strong>Resend (Tokyo, Japan and United States)</strong> sends confirmation
                    emails to people who request app email updates. It may also send our team
                    alerts about place submissions. Resend may also hold a copy of our earlier website
                    waitlist.</li>
                </ul>
                <p className="text-base leading-relaxed sm:text-lg">
                  When Borkd has no photo you can see for a place, the app can use the Google Places ID to
                  request a photo. When you open directions, the app may send the place name, address or
                  coordinates to Google Maps on Android or Apple Maps on iOS.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  People on our team open member data from Australia and South Korea to run, support and
                  protect the service.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We give information to authorities when the law requires it, or when it is necessary to
                  protect a person’s safety. This includes a report of suspected child abuse material.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use Supabase, Twilio, Sentry, Statsig, Resend, Mapbox and Vercel under terms that
                  cover how they process your information for us. Google is independently responsible for
                  how it handles data under the Google Maps Platform terms.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="account-deletion">6. Account deletion</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  For step-by-step instructions, visit{" "}
                  <Link href="/delete-account" className={linkClass}>https://borkd.app/delete-account</Link>.
                  In the app, go to Settings → Account details → Close account → Delete.
                  Uninstalling Borkd does not delete your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  You can also delete your account without reinstalling the app at{" "}
                  <Link href="/delete-account" className={linkClass}>https://borkd.app/delete-account</Link>.
                  The web deletion form accepts Australian mobile numbers only (starting with 04 or
                  +614) and confirms your request with a one-time SMS verification code. If your
                  account uses another mobile number, delete your account in the app or email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a> for help.
                  You cannot self-delete while your account is suspended or while a retained map
                  place is assigned to your account. If you are signed out and cannot access your
                  registered mobile number, you cannot sign in or use the web SMS check to delete
                  your account. Need help? Email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>. We cannot
                  delete your account by email.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If the connection drops, check the result before trying again.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  When deletion completes, we remove your sign-in record and profile, including the mobile
                  number stored there, your optional email-updates address and subscription record, and
                  your dog profiles, Dog Care records, details, supplies, reminders
                  and settings, posts, comments, lists, follows, blocks, place suggestions, hazard reports,
                  answers on hazard warnings, reports you submitted and consent records. We remove photos, videos and files (including
                  Dog Care files) separately. Some can stay in storage after your account is gone, until
                  clean-up removes them. We cannot confirm removal of older files that our records do not
                  link to an account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Copies of database records can stay in backups for about a week after deletion. These
                  backups do not include photos or videos.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  When you delete your account, our deletion system does not ask Twilio, Resend, Statsig
                  or Sentry to delete data. Each keeps what it received for its own retention period.
                  This can include your mobile number at Twilio, your email address at Resend if you
                  requested email updates, usage events at Statsig and filtered error reports at Sentry.
                  Deleting your account does not automatically erase usage events at Statsig. Events
                  from builds before Build 47 may include your account ID. From Build 47, we send
                  random IDs instead (section 4).
                </p>
                <h3 className="text-xl tracking-tight text-content-brand sm:text-2xl">
                  Deletion records
                </h3>
                <p className="text-base leading-relaxed sm:text-lg">
                  We may retain a minimal deletion record for clean-up and operational audit, including for
                  under-16 sign-up removals. It contains no mobile number or date of birth. Your device
                  can check the result of an in-app deletion for up to 30 days after the request. If
                  deletion is still pending, the app checks automatically for the first 30 minutes while
                  open. After that, it checks when you reopen it on the same phone, even if your session
                  has expired. These checks stop if you uninstall the app, sign out yourself or sign in to
                  another account. We unlink the server’s receipt hash from your account when deletion
                  completes. It expires
                  31 calendar days after it was created, using UTC dates. For web SMS requests, we use
                  hashed network addresses and phone numbers to limit requests over a one-hour window.
                  Scheduled clean-up removes expired entries. We may also keep records tied to your account ID: a record that
                  restricts some photo uploads and new video uploads, and file clean-up records with file
                  paths and links to deleted content. Some of these records stay after deletion finishes. The history of
                  accepted public place edits, operator moderation and review histories, reports filed by
                  other members, and combined Dog Care usage counts and hazard answer totals with no account ID may remain.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="website-and-waitlist">7. Website and earlier waitlist</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  The website waitlist at borkd.app is closed. If you joined, we collected your email
                  address to send you waitlist updates. We also stored the time you joined and basic
                  browser details. If we still have this information, we keep it until you ask us to
                  delete it. Email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>
                  {" "}and we will delete it. When you visit the website, we also
                  collect basic technical information such as your IP address, browser and device type, pages
                  visited, and the date and time of your visit.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We do not currently use non-essential cookies, third-party analytics or advertising trackers
                  on this website.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We handle personal information in line with the Australian Privacy Principles under the
                  Privacy Act 1988 (Cth). You can write to{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className={linkClass}
                  >
                    info@borkd.app
                  </a>
                  {" "}
                  to ask for access to, correction of, or deletion of your personal information, including
                  removal of an earlier waitlist email address. To delete your Borkd account, use the app or{" "}
                  <Link href="/delete-account" className={linkClass}>https://borkd.app/delete-account</Link>.
                  Section 9 explains how to complain.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="how-we-use-protect-and-keep-your-information">8. How we use, protect and keep your information</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use your information to: create your account and sign you in; run the map and
                  community and show your public contributions to other members; show places near
                  you and order results; run Dog Care, reminders and weekly recaps; send the
                  notifications and email updates that you turn on; review reports, enforce our
                  Terms and keep people safe; fix faults, measure feature use and improve Borkd;
                  answer your messages; and meet our legal duties.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We may use the content you submit to build, test and train the systems behind
                  Borkd’s own features. We do this only after you accept, in the app, Terms that say
                  so. We do not use your Dog Care records or files to train these systems. We need
                  your separate permission before we feature your content on our website, in app
                  store listings or in advertising. We also need your separate permission before we
                  give or license your content to another company for its own use, including to
                  train an artificial intelligence or machine-learning model.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  The app sends your information to our servers over encrypted connections (HTTPS). We
                  keep your account information while your account is open. Section 6 says what
                  we remove and what can stay. You can turn off location and notifications in your
                  device settings, and email updates and usage data sharing in the app under Settings.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="complaints">9. Complaints</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  If you think that we mishandled your personal information, email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a> with the
                  subject “Privacy”. Tell us what happened and how to contact you. We investigate
                  and aim to send a written answer within 30 days. If you are unhappy with our
                  answer, or have no answer after 30 days, you can ask the Office of the Australian
                  Information Commissioner (OAIC) at{" "}
                  <a href="https://www.oaic.gov.au" className={linkClass}>oaic.gov.au</a> whether it
                  can consider your complaint.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="contact-us">10. Contact us</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  For support or privacy requests, email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>.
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
