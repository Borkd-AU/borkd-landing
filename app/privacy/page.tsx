import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ReadingShell } from "@/components/landing/ReadingShell";
import { RevealHeading } from "@/components/landing/RevealHeading";
import { SectionHeading } from "@/components/landing/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy — Borkd",
  description: "How Borkd handles information on its website and in its mobile app during testing.",
  alternates: { canonical: "https://borkd.app/privacy" },
};

const linkClass = "text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2";

const testBuildRows = [
  [
    "1",
    "The app says: 'Other records stay only where the law requires it.'",
    "The fact: Some records stay after account deletion for operating reasons. They can include a record tied to your account ID that blocks new uploads, photo clean-up records, older paths that contain an account ID, the history of accepted place edits, and operator review histories.",
  ],
  [
    "2",
    "The app says: 'Only you can see this.'",
    "The fact: A public photo link can still work, and someone who already loaded the item may still have a copy. Authorised reviewers can see the report and its moderation status.",
  ],
  [
    "3",
    "The app says: 'Don’t worry, your report is anonymous.'",
    "The fact: We store the sender’s account ID with the report, and other members do not see who sent it.",
  ],
  [
    "4",
    "The app says: 'Email me Borkd updates (optional)'",
    "The fact: We record that choice. Phone sign-up does not ask for an email address.",
  ],
  [
    "5",
    "The app says: 'If it is not finished tomorrow, tell the Borkd team and we finish it for you.'",
    "The fact: The screens with this sentence show no contact details. We have no reviewed procedure yet for the team to complete a deletion on request. A message alone does not start deletion. The contact is under ‘Ask us’. What to do is under ‘Account deletion’.",
  ],
  [
    "6",
    "The app says: 'We started to delete your account, but some photos are not removed yet.'",
    "The fact: The app shows this message for any pending reply, not only when photos remain. The message does not identify exactly what is left.",
  ],
  [
    "7",
    "The app says: 'Account deleted' / 'We deleted your account.' / 'We removed your account and your details.'",
    "The fact: The service confirms only that your sign-in account is gone. Some clean-up may still be pending. Some operational records stay. We cannot confirm removal of an older file that our records do not link to an account. In Settings, ‘Account deleted’ appears if sign-out fails. If this screen stays open, tap Close account to retry signing out.",
  ],
  [
    "8",
    "The app says: 'This removes your account, dogs, posts, pawprints, photos, lists and reports.'",
    "The fact: We cannot confirm removal of an older file that our records do not link to an account.",
  ],
  [
    "9",
    "The app says: 'A record that the deletion ran stays for up to 90 days.' / 'A record that the removal ran stays for up to 90 days.'",
    "The fact: The process that removes the record is not in place yet. The record of a deletion that is not finished stays until the deletion finishes.",
  ],
  [
    "10",
    "The app says: 'It does not hold your phone number or your date of birth.'",
    "The fact: The deletion record has no field for your phone number or your date of birth.",
  ],
  [
    "11",
    <>The app says: &apos;By continuing, you agree to our<br />privacy policy &amp; terms of service&apos;</>,
    "The fact: This line is on the Get started sheet, where you enter your mobile number. That sheet has no EULA link, and the Log in screen has no policy link. Nothing on that sheet records an agreement. We record the choice you submit on the agreement screen after the age check.",
  ],
  [
    "12",
    "The app says: 'Delete pup' / 'Delete ${name}?' / 'This removes ${name} from your profile and pack. This cannot be undone.'",
    "The fact: The dog’s record is switched off, not erased (${name} stands for the dog’s name). The switched-off record is removed if account deletion completes.",
  ],
  [
    "13",
    "The app says: 'This account is suspended. Contact the Borkd team if you think this is a mistake.'",
    "The fact: This message shows no contact details and no link. The contact is under ‘Ask us’.",
  ],
  [
    "A2",
    "The app says: 'Our terms or privacy policy have changed. Please review and agree to continue.'",
    "The fact: This message appears when the agreement screen loads and finds an earlier agreement record for you. It can appear even if the documents have the same versions.",
  ],
  [
    "A4a",
    "The app says: 'Couldn't load the agreements. Try again.'",
    "The fact: This message also shows when the list loads but one of the three documents is missing or has no link. Retry can work after a temporary error. A missing document or link must be fixed.",
  ],
  [
    "A4b",
    "The app says: 'We could not save your choices. Please try again.'",
    "The fact: Your choices may already be on record when this message appears.",
  ],
  [
    "A5",
    "The app says: 'Your mobile number is your login. No passwords, no spam. Promise.'",
    "The fact: The app asks for a text message to your number only to send you a sign-in code. Your mobile number is stored with your sign-in record. It can also be saved to your Borkd profile as part of sign-up.",
  ],
  [
    "A7",
    "The app says: 'Something went wrong' / 'We could not delete your account. Please try again.'",
    "The fact: This message also shows when the service refuses the deletion because the account owns a place that needs an ownership review, and when the service is unavailable. If the same ownership restriction still applies, trying again gives the same refusal. The deletion may already have started or finished when this message appears.",
  ],
  [
    "A8",
    "The app says: 'Not finished yet' / 'We could not finish removing your account and your details.'",
    "The fact: Without confirmation, the screen shows the unfinished message, even if the reply was lost. ‘Not finished yet’ appears only if a retry also gets no confirmation. The removal may already have started or finished.",
  ],
  [
    "A9",
    "The app says: 'It will be removed from your profile, the feed and the place. This can't be undone.'",
    "The fact: A photo file marked for deletion stays in storage until it is removed during clean-up, and its public link can still work.",
  ],
  [
    "A11",
    "The app says: 'Other owners can discover your list on their feed or through a shared link'",
    "The fact: This build has no feed of lists and no Share action on a list. Another signed-in member can open a Public list only with its ID, and only if your account is public or they are an approved follower, and no block applies.",
  ],
  [
    "A13",
    "The app says: 'Share this publicly on the Borkd map – other owners will thank you!'",
    "The fact: The app saves this tick with the post, and the box starts ticked. This build has no map layer that reads it. Ticking or clearing this box does not change who can see your pawprint on the place’s page.",
  ],
  [
    "A14a",
    "The app says, when you remove a follower: 'They won’t be able to view your posts, lists, and events'",
    "The fact: This holds for your posts, pawprints and public lists only when your account is private. With a public account they can still see them. Your dogs can still appear among those going to events you join.",
  ],
  [
    "A14b",
    "The app says: 'They won’t be able to find your profile or content on Borkd'",
    "The fact: Blocking hides each member’s profile and social content from the other. A blocked member can still see an active hazard you reported, shown without your account name, and a photo’s public link can still work.",
  ],
  [
    "X1",
    "The app says: 'Tap Close account again later today to finish.' / 'Try again later today.'",
    "The fact: A later try can also end as not finished.",
  ],
] as const;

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
                  <strong className="font-medium">Effective date:</strong> 7 December 2026
                </p>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Version:</strong> 2026-12-07
                </p>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Policy URL:</strong>{" "}
                  <Link href="/privacy" className={linkClass}>https://borkd.app/privacy</Link>
                </p>
              </header>

              <p className="text-base leading-relaxed sm:text-lg">
                This policy applies to the Borkd website (including the waitlist) and the Borkd mobile app
                during testing, replacing the earlier 10 May 2026 waitlist-only privacy policy. A longer
                version of this policy will follow with a new agreement screen.
              </p>

              <p className="text-base leading-relaxed sm:text-lg">
                Park Bench Labs Pty Ltd (ABN 39 696 477 755) runs Borkd from Sydney, Australia.
              </p>

              <p className="text-base leading-relaxed sm:text-lg">
                To invite you, we ask you for one email address. The person who invites you gives it to one
                person of our team, by direct message. That person puts it into TestFlight, and Apple sends
                you the invite. We use your email address only for this test. We do not ask you for a mobile
                number for the invite. You enter your number yourself in the app when you sign up. The person
                who invites you can already have your number as a personal contact, and can use it to send you
                messages about the test. For the invite, that person does not pass your number on. We keep a
                short record that we sent you our note about the invite, the date, and what you answered. The
                record has a row number in place of your name. It holds no email address and no phone number.
                We delete our copies of the messages that hold your email address after you leave the test or
                after the test ends, whichever is first.
              </p>

              <section className="space-y-3">
                <SectionHeading>Sign-in and agreements</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  The app signs you in with your mobile number. When you request a code, the app sends a valid
                  number to our sign-in service to request a text message. The app then sends the number and
                  the code you type to the same service to check them. Both steps happen before the age check
                  and before the agreement screen. Your mobile number is stored with your sign-in record. It
                  can also be saved to your Borkd profile as part of sign-up.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Your phone works out whether you are 16 or older. The date of birth is not sent to us and is
                  not stored. If you are 16 or older, we store that you passed the check and the time. If the
                  date entered shows you are under 16, the app blocks sign-up and tries to remove the account.
                  If the removal cannot finish, the app shows Try again. If removal still hasn’t finished, you
                  or a parent or guardian can tell us what happened at the contact under ‘Ask us’. A removal
                  attempt that failed may not have reached our service. For a new deletion request, see ‘Ask
                  us’.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We record the version label sent by the agreement screen. We record each yes on that screen
                  with that label and the time we received it. If it no longer matches the current required
                  version, the app asks you to agree again at the next account check that succeeds.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  In this build, the EULA link opens our Terms of Service page at{" "}
                  <Link
                    href="/terms"
                    className={linkClass}
                  >
                    https://borkd.app/terms
                  </Link>
                  .
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We record your choice in the “Email me Borkd updates” box.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We do not currently send update emails to app test accounts during this test.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>What you share</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We store the profile, dog details, posts, pawprints, photos, comments, lists and reports you
                  add, and your follows and blocks.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Accounts are public unless you turn on Private account in Settings, under Privacy. When you
                  switch to a private account, existing followers can still see your posts, pawprints and
                  public lists in the app. New followers need your approval. With a private account, other
                  members can still see your name, username and profile photo, your dogs’ names and photos,
                  your comments on other people’s posts, and your dogs among those going to events you join.
                  Your profile also shows how many members follow you, how many you follow, and your post and
                  pawprint counts.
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
              </section>

              <section className="space-y-3">
                <SectionHeading>Location and hazards</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use your location only if you allow it, and only while you are using the app. When you
                  tap the app’s Allow location button, the app tries to record that yes with its own fixed
                  label. That record can be missing if the save fails. If you choose a place for a post or
                  pawprint, we link it to that place.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  A hazard report includes the exact spot you mark. Signed-in members looking at that area can
                  see the active hazard on the map, even if your account is private or you have blocked them.
                  The map shows it without your account name. A hazard drops out of map results 14 days after
                  submission. Expiry does not erase the report record or its photos. The record stays until
                  the reporter’s account is deleted.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Companies that receive information</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  Supabase receives the account, content, photo, search and location data the app sends to our
                  services. Our text-message provider receives your mobile number and sign-in message. The app
                  asks Mapbox for map images of the area you are looking at.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If the app finds no Borkd photo you can see for a place, it can ask Google for one using
                  Google’s ID for that place. On Android, Directions can send the place’s coordinates or its
                  name and any available address to Google Maps. On iPhone, a Directions link to Apple Maps
                  includes the place’s name and may also include its coordinates or address.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Our text-message sign-in provider is Twilio (Twilio Verify).
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Our service providers may store or process information in Australia (including our Supabase
                  database region in Sydney) and in the United States (including Twilio, Mapbox, Google,
                  Apple, Vercel, and Resend).
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Apple and TestFlight</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  Apple gives you the app through TestFlight. Apple collects crash logs and usage data from
                  TestFlight, and you cannot turn this off. The current version of the app has no advertising
                  tools, no analytics or crash-reporting tools switched on, and no push notifications. Apple
                  shares data with us: your invite email and the name that we entered with it, if any, the
                  type and the state of your invite, your installs and app version, your device model and a
                  device identifier, your iOS version and language, the number of your sessions and crashes,
                  and crash logs. If you send feedback or a screenshot from TestFlight, Apple and we get it,
                  with more details of your device. We use this data only to repair and improve the app. We
                  give it to no other company. Apple keeps feedback for one year and may keep crash and usage
                  data until bugs are fixed. Apple also keeps installation details for its analytics,
                  accounting, reporting and work against fraud. For a request about TestFlight data that we
                  receive, write to{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className={linkClass}
                  >
                    info@borkd.app
                  </a>
                  . See Apple’s{" "}
                  <a
                    href="https://www.apple.com/legal/privacy/data/en/test-flight/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    TestFlight &amp; Privacy
                  </a>
                  {" "}
                  page for more information. We read this data in Apple&apos;s tool for developers. We do not
                  copy it into another tool. If you ask to leave the test, we remove your email address from
                  the TestFlight group. Apple can still keep the data that it already has.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Account deletion</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  Leaving the test, or removing the app from your phone, does not delete your account. If you
                  can open Settings, choose Account details, tap Close account, then tap Delete in the
                  confirmation. If the app says that the deletion is not finished, write to{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className={linkClass}
                  >
                    info@borkd.app
                  </a>
                  . We look for the cause, and we run our photo clean-up. We tell you when you can try again.
                  Then tap &quot;Close account&quot; again, then &quot;Delete&quot;. On the under-16 screen,
                  the button is &quot;Try again&quot;. When the service confirms that your sign-in account is
                  gone, the app tries to sign you out. Some clean-up may still be pending.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If account deletion completes, your account, dogs, posts, pawprints, lists and reports are
                  removed. A completed deletion removes your sign-in record and phone number from the account,
                  along with your own comments, blocks, place suggestions, hazard reports and consent records.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Photo removal is one reason an accepted request may still be pending. The app’s message does
                  not identify exactly what is left.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We cannot confirm removal of an older file that our records do not link to an account.
                </p>
                <h3 className="text-xl tracking-tight text-content-brand sm:text-2xl">
                  Deletion records
                </h3>
                <p className="text-base leading-relaxed sm:text-lg">
                  After account deletion, the deletion record and some operational records stay. They can
                  include a record tied to your account ID that blocks new uploads, photo clean-up records,
                  older paths that contain an account ID, the history of accepted place edits, and operator
                  review histories. Other members’ reports can stay with their accounts.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  The app says: &apos;A record that the deletion ran stays for up to 90 days.&apos; The
                  under-16 screens say: &apos;A record that the removal ran stays for up to 90 days.&apos; The
                  process that removes the record is not in place yet. The record of a deletion that is not
                  finished stays until the deletion finishes.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Website and waitlist</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  When you join the waitlist at borkd.app, we collect your email address to send you waitlist
                  updates. We keep it until you ask us to delete it. When you visit the website, we also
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
                  to ask for access to, correction of, or deletion of your information. You can also lodge a
                  complaint with the{" "}
                  <a
                    href="https://www.oaic.gov.au/privacy/your-privacy-rights"
                    className={linkClass}
                  >
                    Office of the Australian Information Commissioner (OAIC)
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Ask us</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  You can write to us about the test at{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className={linkClass}
                  >
                    info@borkd.app
                  </a>
                  , or you can reply to the person who invited you. We then get your message, the email
                  address or the number that you write from, and what you put in the message, for example a
                  screenshot. Our team reads these messages. We use them to answer you, to handle your
                  requests, and to repair the app and its place information. If another person of our team
                  must act, we give that person what is necessary, by direct message. The email service and
                  the message service that carry a message also handle it. Other than the direct message
                  within our team, we do not copy these messages, or the name, email address or phone number
                  in them, into another tool. When we work on a fault that you report, we describe it in our
                  own words. We do not have a fixed time for how long we keep these messages.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Before we act on a request, the person who invited you confirms that the message is from
                  you. That person can ask you a question. A message alone does not start an account deletion.
                  Start the deletion in the app. If you cannot sign in, write to{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className={linkClass}
                  >
                    info@borkd.app
                  </a>
                  . We answer you and tell you what is possible.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Test build appendix</SectionHeading>
                <div
                  className="overflow-x-auto rounded-sm border border-border-muted focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2"
                  role="region"
                  aria-labelledby="test-build-appendix"
                  tabIndex={0}
                >
                  <table className="w-full text-left text-sm leading-relaxed sm:text-base">
                    <thead className="bg-background-brand text-content-brand">
                      <tr>
                        <th scope="col" className="px-3 py-2">#</th>
                        <th scope="col" className="w-1/3 px-3 py-2">App wording</th>
                        <th scope="col" className="px-3 py-2">What it means</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testBuildRows.map(([id, wording, meaning]) => (
                        <tr key={id} className="border-t border-border-muted align-top">
                          <th scope="row" className="px-3 py-2 font-medium">{id}</th>
                          <td className="min-w-40 px-3 py-2">{wording}</td>
                          <td className="min-w-56 px-3 py-2">{meaning}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </article>
          </div>
        </main>
      </ReadingShell>
      <SiteFooter />
    </>
  );
}
