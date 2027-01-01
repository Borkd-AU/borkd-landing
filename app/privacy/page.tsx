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
                {/* set on the publication day */}
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Effective date:</strong> 1 January 2027

                </p>
                {/* set on the publication day */}
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Version:</strong> 2027-01-01
                </p>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Policy URL:</strong>{" "}
                  <Link href="/privacy" className={linkClass}>https://borkd.app/privacy</Link>
                </p>
              </header>

              <p className="text-base leading-relaxed sm:text-lg">
                This policy applies to the Borkd website at borkd.app, including our earlier website
                waitlist, and the Borkd mobile app on iOS and Android, including pre-release testing
                where applicable. It replaces our previous privacy notice.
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
                  You must be 16 or older to use Borkd. Your device checks the birth date you enter and
                  does not send it to us. We ask Apple or Google for an age range where available. You
                  can decline. We do not store your birth date, age or age range from the device checks. If someone includes age information in a message or report, we may keep it as described in sections 2 and 6. You cannot use member
                  features until you pass the check and accept the Terms.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If you decline or get no clear answer, email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a> for review.
                  Include your case code, name, an adult’s name, role and organisation, and permission
                  to contact the adult. We find a public contact. They confirm the request with you and
                  say whether they know directly you’re 16 or older. If unsure or silent for 14 days,
                  try one other adult. Send no files or birth dates.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We lock member access immediately if your birth date or phone check indicates you’re
                  under 16 or we find an underage report credible. We hide your profile, dogs, posts,
                  pawprints, comments, follows and hazard warnings from other members. Existing public
                  photo links can still work, and existing video links can work for up to five minutes
                  after issue.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Notice begins when our server first records that the lock screen was shown on any
                  device. If notifications are enabled, we send one push notification to each active
                  phone without giving the reason. You or your parent or guardian can email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a> for review
                  within 14 days of notice. Account deletion is due 14 days after notice. If our server
                  has no record of notice 30 days after we lock the account, deletion is due on day 30.
                  A review, a confirmed data copy request or a map place we must keep can delay deletion.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We decide within 28 days of the first review request, allowing 14 days for each of up
                  to two adults to respond. We restore access if cleared. Otherwise deletion is due once
                  the review ends and all applicable deadlines have passed.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  While waiting or locked, tap “Get a copy of your data” in the app to request a copy of
                  your own data before deletion. Sign in again by SMS. Confirm your email address in the
                  app with the one-use code Resend sends to that address. For help, email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a> with your
                  case code. Email alone does not start this in-app request or delay deletion. Within 14
                  days of your first request, a member of our team emails the copy to that address or
                  closes the request if verification fails. We delay scheduled deletion only once you
                  confirm your email address in the app. The delay ends seven days after we send the
                  copy or when we close the request. Even if delivery fails, the delay ends no later
                  than 21 days after your first confirmed request began. Repeat requests do not extend
                  these periods. A copy request alone never triggers deletion.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We keep the result type and time, the pass type, the times of phone age requests (30
                  days), the lock, notice and request times, a case code while a case is open, and who
                  decided and when. We keep the email address for a copy until we send the copy or close
                  the request. To limit repeated requests, we also keep a coded form of the email
                  address and the time of each data copy request. We remove them after about 24
                  hours, even if you delete your account sooner. We delete review emails after decision and clear closed cases and codes.
                  We erase decision logs when no longer needed, by account deletion. If the age check is
                  unfinished and no case is open, deletion of a new account is due 30 days after
                  sign-up. This excludes existing members and anyone who passed the check but has yet to
                  complete a profile. Existing members keep their data while waiting. A confirmed data
                  copy request or a map place we must keep can delay scheduled deletion. We count all
                  accounts ever created, including deleted accounts, in one total for safety decisions.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We record the agreement version label and the time you accepted. The app’s{" "}
                  <Link href="/legal/eula" className={linkClass}>/legal/eula</Link>
                  {" "}link opens our <Link href="/terms" className={linkClass}>Terms of Service</Link>.
                  We also record your optional preference to receive Borkd product updates. SMS sign-in
                  needs no email. We use the address that you give for optional product updates only for
                  those updates. We use the address you give for an age review or a data copy only
                  for that request and, for data copies, to limit repeated requests.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If you request Borkd email updates, we store your email address (one per account),
                  the privacy policy version, the request and confirmation times, whether it is
                  pending confirmation or confirmed, the confirmation link expiry time (24 hours),
                  and scrambled (hashed) confirmation and unsubscribe link tokens. We also keep a
                  short-term request-limit record with your account ID, a scrambled (hashed) copy of
                  the email address and the request time to limit confirmation emails over a
                  one-hour window. Resend sends the confirmation email. Email updates stay off until
                  you confirm your address. A confirmation link expires after 24 hours. An
                  unconfirmed address stays on file until you confirm it, remove it as described
                  below, delete your account or we remove expired unconfirmed addresses during
                  periodic manual clean-up. We remove your saved address if you change it or turn
                  off updates while accepting new Terms. You can turn off email updates and remove your saved
                  email address and subscription record when you have app access under Settings (which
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
                  photos, videos and any sound in them, comments, lists, saved places (including when you saved them), reactions, post shares (who shared a post and when), place suggestions, hazard reports, answers on hazard warnings, other reports, follows and blocks. When you save a place or remove it from a list, we record your account, the place, the lists involved, the result and the time. We keep this record until your account is deleted.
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
                  and your comments on other people’s posts. Your profile also shows how many members follow
                  you, how many you follow, and your post and pawprint counts.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use follow and block relationships to decide which posts you can see. Your
                  selected dogs’ likes, dislikes and needs can affect the order of place results.
                  We choose Discover posts with your lead dog’s likes, dislikes and needs, your
                  saved places, your reactions and nearby places. We store the coordinates of places
                  you suggest with your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  These public links exclude hazard photos and private Dog Care files. Anyone with a
                  photo’s public link can open it without a Borkd account. The cover picture made
                  from your video works like a photo. Anyone with its link can open it. Making your account
                  private, blocking someone, or having a post hidden does not turn a photo’s link off.
                  Hiding is not deleting. A photo file marked for deletion stays in storage until it is
                  removed during clean-up, and its public link can still work. When you post a video,
                  the app may make and upload a smaller video preview even if you turn off autoplay.
                  When you choose a video for a post, the app starts to upload it, with its sound, to
                  private storage before you tap Post. If you never post it, clean-up can remove it from
                  24 hours after the upload starts. The exact time varies.
                  Neither video file has a public link. Signed-in members who can see the post get
                  links that expire after five minutes. Scheduled clean-up deletes the preview first,
                  then the video. Both files can stay in storage after account deletion until clean-up
                  runs. Your autoplay setting and the amount of data autoplay uses each day stay on your phone.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Your blocked-users list can still show accounts you blocked while those accounts are active.
                  We store your account ID with the reports you send. Other members, including the person you
                  reported, are not shown who sent it.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  When you use a partner cafe offer, we store your account ID, the cafe, the time, the
                  date in Sydney, a request ID and whether it was a test. We may pay some cafes based
                  on uses. Our team can count monthly uses by cafe without account IDs. We give cafes
                  no member data. If you report an offer, we store your reasons and any text you add,
                  the cafe, the screen you used, the offer version, treat name and active status, a
                  request ID and the time.
                </p>
                <h3 className="text-xl tracking-tight text-content-brand sm:text-2xl">
                  Messages
                </h3>
                <p className="text-base leading-relaxed sm:text-lg">
                  Where available, Messages lets two members chat by text. By default, only members who follow each other can write to each other. If you turn on requests in your settings, another member can send you one message, with no links or shared posts.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  To run chats, our server stores the text, sender, recipient, time, shared places and events, replies, reactions, event answers and requests. We also store your message settings. When you send a message, our server checks it against a word filter and refuses blocked words.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use message times to put recent and frequent chats first when you choose a friend to send to.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Some versions let you share a post as a link. We use the share record to count shares. Each time we show the post, we check whether the recipient can view it in Borkd. If they can’t, they see “This post isn’t available”. Text sent with the link stays. Older versions show only that text or “Shared a post”.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Where events are available, you can answer Going or Can’t go to an event shared in a chat. Friends who have that event in a chat with you can see your answer. Staff see only the total number of Going answers, without names. We delete answers 30 days after the event ends or is cancelled.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  For each chat, we save only the last time you read a new message from the other person. While you can message each other, some versions show the sender “Seen” and a time, “yesterday” or a date once you read their latest message. This works even if your version doesn’t show “Seen”. You can’t turn it off.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Messages are not end-to-end encrypted. You can both read the chat unless one of you blocks the other or an account is locked or suspended. We explain who keeps access below. Our admin site shows staff only reported chats and records each view. Anyone on our team or at our host, Supabase, with direct database access could read any chat. We don’t automatically record those reads.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If you report a message, staff can see a copy of it and up to 10 messages on either side. A whole-chat report copies the latest 20 messages. For a shared post, the report includes the post ID, the dog’s name and any accompanying text. It leaves out the photo and caption. For a reported chat, staff can remove a message that the reported member sent. It is then empty for both of you.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Report copies survive Unsend and account deletion. We delete the copies and the reporter’s note 90 days after the report closes. For child safety reports, we keep them until staff release them. We keep the reasons and dates. Section 5 explains when we share information with authorities.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Clean-up empties each message after 365 days. Unsend clears the message for both of you. The other person may already have seen it. Delete conversation hides the chat only from you. Neither action clears read times or post share records. Earlier backups can still contain unsent, removed or emptied messages for up to seven days.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If you block a member, you no longer see your chat with them. The member you blocked can still read the earlier messages. Neither of you can send new ones. If an account is locked or suspended, that member cannot open Messages. The other member can still read the earlier chat but cannot send.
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
                  care dates. We record the week of the last recap shown to you and the week of the
                  last one you opened. Our combined Dog care counts omit account IDs.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="location-and-hazards">3. Location and hazards</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We require your postcode at sign-up for your account details only. If you select a
                  suburb, the app also sends us its name and state. We save both with your postcode.
                  We record when you choose “Allow location” in the app. That record does not
                  include your location.
                  While you use the app, your phone can send us your precise or approximate location
                  with your permission for nearby results, Discover and place searches. Approximate
                  location makes nearby results less exact. Without location access, Discover uses
                  central Sydney. We receive the map area you view. We do not collect your location in
                  the background. A place you select for a post or pawprint can appear with it.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We store the exact spot you mark, the hazard category and any hazard type you type
                  in, with your account ID. Other members do not see a hazard type you type in. You can
                  add one photo. We strip metadata. Only signed-in members with access can open it
                  while the warning is live. If you block a member or they block you, neither of you
                  can open the other’s hazard photo. Waiting, locked or suspended viewers cannot open
                  it. If the reporter is locked or suspended, nobody else in the community can open the
                  photo. When a member reports a problem with an active warning, we immediately stop
                  members from opening its photo. A screen that is already open can still show the
                  photo until the app checks again. The report does not remove the warning from the
                  map. Once the warning is removed or expires, members cannot open the photo, even with
                  a saved link. We keep the file until account deletion and remove it as part of
                  account clean-up. The current app has no hazard note box. We keep notes sent from
                  older builds private. Other signed-in members can see the spot and category on the
                  map, even if your account is private or you have blocked them. We omit the reporter’s
                  name, but photos could identify them. Warnings can appear for up to 14 days, or less
                  if an operator expires the warning early or the reporter’s account is suspended or
                  age-locked. In Build 47 and later, you can remove your own warning from the map while
                  you have member access, and other members can answer “Still there” or “No longer
                  there” on some warnings. Two consecutive “No longer there” answers from different
                  members can remove a warning early, and we show only the count while keeping answers
                  linked to accounts for up to 30 days or until account deletion, whichever comes
                  first. Removal or expiry takes the warning off the map and leaves the report on file
                  until account deletion.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="diagnostics-analytics-and-notifications">4. Diagnostics, analytics, and notifications</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    <strong>Advertising and tracking.</strong> We promote partner cafes by showing them
                    first in ‘Near you’ and marking their offers and map pins ‘Partner’. With your
                    permission, we use your location to show nearby partner offers. Cafes offer a free
                    treat with a purchase. We do not sell personal information or track you across
                    other companies’ apps or websites. The iOS app declares tracking off, and the
                    Android app does not use the Android Advertising ID.
                  </li>
                  <li>
                    <strong>Error monitoring.</strong> When error reporting is enabled, we send
                    Sentry filtered reports of JavaScript errors, including fatal errors, of place
                    photos or a map that fail to load, and of failures to read or save app data on
                    your phone. A report includes an error code and may include the time, a random
                    ID for that error and the app and operating system versions. It can
                    also include code locations and up to ten earlier error codes or, for a photo,
                    the platform, failure code, reason and number of tries. Sentry sees your IP
                    address when it receives a report. We remove account IDs, original messages, URLs and
                    attachments and instruct the SDK to disable IP inference. We disable native
                    crash reporting, performance tracing, profiling and replays in Sentry. Other
                    SDKs can collect their own diagnostics as described below.
                  </li>
                  <li>
                    <strong>Earlier test builds.</strong> Build 47 does not use Statsig. Earlier
                    test builds, including Builds 45 and 46, could send Statsig installation and app
                    details before sign-in and link them to your account after sign-in. They could
                    also send usage data, including feature checks, without a sharing choice. We
                    used this data to roll out features and measure how they worked. Statsig
                    estimated your country, state and city from your IP address and stored them with
                    each action. Its terms allow it to keep the data as long as needed to
                    provide, support and improve its services.
                  </li>
                  <li>
                    <strong>Push notifications.</strong> If you enable notifications, we use your device’s
                    push token to send community, message, app, and optional Dog Care or weekly recap notifications directly through Apple Push Notification service (APNs) on iOS and Firebase Cloud Messaging (FCM) on Android. On Android, Firebase can create an
                    app installation identifier for messaging. If you turn on notifications, we
                    associate the delivery token with your account. Care alerts use general wording and a notification reference. A message alert says only “You have a new message”. It gives no name and no message text. We store when you last read your notifications and
                    whether you’ve seen the guide.
                  </li>
                  <li>
                    <strong>App stores and pre-release testing.</strong> Apple, through the App Store
                    and TestFlight, and Google, through Google Play, may collect crash logs, installation
                    diagnostics and feedback under their own privacy policies. We use the platform
                    diagnostics we receive only to fix bugs and improve Borkd.
                  </li>
                  <li>
                    <strong>App updates.</strong> Starting with Build 54, the app checks our server at Supabase each time it starts and automatically downloads any available update. You can’t turn this off. The check sends a random ID for your installation, your phone type and app version. It may also send IDs for the updates built into the app and currently running. After an update is installed, the app also sends that update’s ID with its other requests to our server and with error reports to Sentry. Our server sees your IP address and the time of the request. If an update fails to start, the app may send IDs for recent failed updates and the last error text, which could include personal information.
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
                  <li><strong>Supabase (Sydney, Australia database region)</strong> hosts our account, community, Messages, dog care, file, location and request data, including request and error logs that can contain search text, your location and photo file addresses. We keep these
                    logs for 7 days. Supabase says it stores platform logs in the European Union.</li>
                  <li><strong>Twilio (United States)</strong> sends and checks one-time SMS codes through
                    Twilio Verify. Twilio may also use your mobile number and SMS records to operate
                    and bill for its services, protect its systems, train tools to detect abuse,
                    help carriers and authorities fight fraud, meet legal obligations, analyse and
                    forecast its business, and develop and improve its products. It may also turn
                    these records into anonymous statistics. Twilio independently decides how to
                    use this information for those additional purposes under its Data Protection
                    Addendum.</li>
                  <li><strong>Mapbox (United States)</strong> receives requests for map tiles for
                    the area you view. Each request includes your IP address. When you pick a spot
                    to suggest a place or report a hazard, the small map preview also sends that
                    spot’s location to Mapbox. Borkd turns off
                    Mapbox Telemetry each time the app starts. Turning it on lets Mapbox record
                    events in the app. On Android, Mapbox also receives your location for its
                    analytics if you turn telemetry on and allow location access. To turn it on, tap the information button
                    on the map and select Mapbox Telemetry. It stays on until you turn it off there or
                    the app starts again. Mapbox’s iPhone software lists seven types of data for app
                    functions and analytics. These are approximate location, precise location,
                    user ID, product interaction, other usage data, performance data and other
                    diagnostic data. Mapbox lists all seven as unlinked to your identity. We
                    cannot confirm that turning telemetry off prevents collection of all seven
                    types.</li>
                  <li><strong>Google (United States)</strong> provides place photos through Google Places,
                    directions through Google Maps, app distribution through Google Play and push delivery
                    through Firebase Cloud Messaging. When we request a place photo, Google Places
                    receives the place ID. When your iPhone requests a Google place photo directly,
                    Google receives the place ID and sees your IP address. Borkd sends its app key
                    without your name, mobile number or Borkd account ID. For Google Places on
                    iPhone, Google lists a device ID and other data as linked to your identity. It
                    lists approximate location, performance data, product interaction and search
                    history as unlinked. Google lists all six for analytics, and the device ID and
                    approximate location also for app functions. It also lists precise location as
                    unlinked for app functions. These declarations alone do not tell us what Google
                    collects in Borkd. Google and its
                    affiliates may use and retain request data to provide and improve Google
                    products and services under Google’s Privacy Policy. On Android, the Google Places SDK can also collect your IP address, an
                    app-specific identifier, usage and request details, device information and crash
                    diagnostics to operate and improve Google services.</li>
                  <li><strong>Apple (United States)</strong> provides app distribution through the App Store,
                    directions through Apple Maps and push delivery through APNs.</li>
                  <li><strong>Apple’s Declared Age Range and Google Play Age Signals</strong> handle
                    the age-range request in section 1.</li>
                  <li><strong>Sentry (United States)</strong> handles error diagnostics.</li>
                  <li><strong>Amplitude, Inc. (United States)</strong> provides Statsig, which holds
                    usage data from test builds before Build 47 (section 4).</li>
                  <li><strong>Vercel (United States)</strong> hosts the website, the web deletion form and
                    our team’s admin site.</li>
                  <li><strong>Resend (Tokyo, Japan and United States)</strong> sends email update
                    confirmations and one-use codes to confirm where to send data copies. It may also
                    send our team alerts about place submissions. Resend may also hold a copy of our
                    earlier website waitlist.</li>
                </ul>
                <p className="text-base leading-relaxed sm:text-lg">
                  The app can use the Google Places ID to request a photo from Google even when a
                  member has already added a photo of that place. When you open directions, the app may
                  send the place name, address or coordinates to Google Maps on Android or Apple Maps on
                  iOS.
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
                  <a href="/delete-account" className={linkClass}>https://borkd.app/delete-account</a>.
                  In the app, go to Settings → Account details → Close account → Delete.
                  If you are still signing up, waiting for the age check or age-locked, tap “Delete
                  account” on that screen instead.
                  Uninstalling Borkd does not delete your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  You can also delete your account without reinstalling the app at{" "}
                  <a href="/delete-account" className={linkClass}>https://borkd.app/delete-account</a>.
                  The web deletion form accepts Australian mobile numbers only (starting with 04 or
                  +614) and confirms your request with a one-time SMS verification code. If your
                  account uses another mobile number, delete your account in the app or email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a> for help.
                  While waiting or age-locked, you can request deletion in the app or, with an
                  Australian mobile number, on the web form. Other suspensions or an assigned retained
                  map place can prevent self-deletion. If you are signed out and cannot access your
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
                  and settings, posts, comments, lists, saved places, records of place saves and removals, follows, blocks, place suggestions, hazard reports,
                  answers on hazard warnings, messages you sent, your reactions to messages, event answers, message settings and read times, records of posts you shared, reports you submitted outside Messages and consent records. We keep reports you filed in Messages without the link to your account. Section 2 explains what happens to report copies and notes. We remove photos,
                  video previews, videos and other files (including Dog Care files) separately. Some can
                  stay in storage after your account is gone until clean-up removes them. Scheduled
                  clean-up deletes the preview first, then the video. We cannot confirm removal of older
                  files that our records do not link to an account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Copies of database records can stay in backups for about a week after deletion. These
                  backups do not include photos or videos.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  When you delete your account, our deletion system does not ask Twilio, Resend, Statsig
                  or Sentry to delete data. Each keeps what it received for its own retention period.
                  This can include your mobile number at Twilio, your email address at Resend if you
                  requested email updates or a data copy, usage events at Statsig and filtered error
                  reports at Sentry. Deleting your account does not automatically erase usage events at
                  Statsig. Those events come from test builds before Build 47 and may include your
                  account ID (section 4).
                </p>
                <h3 className="text-xl tracking-tight text-content-brand sm:text-2xl">
                  Deletion records
                </h3>
                <p className="text-base leading-relaxed sm:text-lg">
                  We may retain a minimal deletion record for clean-up and operational audit, including
                  when an age lock ends in deletion. It contains no mobile number or date of birth. Your
                  device can check the result of an in-app deletion for up to 30 days after the request.
                  If deletion is still pending, the app checks automatically for the first 30 minutes
                  while open. After that, it checks when you reopen it on the same phone, even if your
                  session has expired. These checks stop if you uninstall the app, sign out yourself or
                  sign in to another account. We unlink the server’s receipt hash from your account when
                  deletion completes. It expires 31 calendar days after it was created, using UTC dates.
                  For web SMS requests, we use hashed network addresses and phone numbers to limit
                  requests over a one-hour window. Scheduled clean-up removes expired entries. We may
                  also keep records tied to your account ID: a record that restricts some photo uploads
                  and new video uploads, and file clean-up records with file paths and links to deleted
                  content. Some of these records stay after deletion finishes. The history of accepted
                  public place edits, operator moderation and review histories, reports filed by other
                  members, and combined Dog Care usage counts and hazard answer totals with no account
                  ID may remain. Records of used partner offers also remain without your account ID. We
                  keep no record that marks your mobile number as age-locked after deletion. For reports outside Messages, a member of our team removes age evidence from the report text by hand once the report and any review are finished. Copies in daily backups stay until those backups expire. Our age review notes and histories record only the result. In Messages, staff cannot remove age evidence separately from a copied message. It stays until we delete the whole copy. Section 2 explains how long we keep copies and the reporter’s note, including for child safety reports.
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
                  removal of an earlier waitlist email address. We may ask you to confirm your identity
                  before we give you access to personal information or correct it. An email alone is not
                  enough to change the mobile number on an account. To delete your Borkd account, use the
                  app or{" "}
                  <a href="/delete-account" className={linkClass}>https://borkd.app/delete-account</a>.
                  Section 9 explains how to complain.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="how-we-use-protect-and-keep-your-information">8. How we use, protect and keep your information</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use your information to: create your account and sign you in; run the map and
                  community and show your public contributions to other members; show places near
                  you and order results; run Dog Care, reminders and weekly recaps; check that members
                  are 16 or older; run partner offers; send the notifications and email updates that you
                  turn on; review reports, enforce our Terms and keep people safe; fix faults, measure
                  feature use and improve Borkd; answer your enquiries; and meet our legal duties.
                  Sections 1, 2 and 6 explain how we handle age checks and reports. We exclude age information from training.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We may use the content you submit to build, test and train the systems behind
                  Borkd’s own features. We do this only after you accept, in the app, Terms that say
                  so. We do not use your Dog Care records or files to train these systems. We don’t currently use message text for AI, statistics or advertising. We need
                  your separate permission before we feature your content on our website, in app
                  store listings or in advertising. We also need your separate permission before we
                  give or license your content to another company for its own use, including to
                  train an artificial intelligence or machine-learning model.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  The app sends your information to our servers over encrypted connections (HTTPS). No
                  online service is completely secure. If a data breach affects your information, we
                  will notify you when the law requires it. The notice will explain what happened, what
                  information was involved and what you can do. We keep your account information while
                  your account is open. Section 6 says what we remove and what can stay. You can turn
                  off location and notifications in your device settings, and email updates in the app
                  under Settings.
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
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>. To report a
                  security problem, email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a> with the
                  subject ‘Security’.
                </p>
              </section>

              <p className="text-xs leading-relaxed text-balance text-content-secondary">
                Some place names and locations{" "}
                <a href="https://www.openstreetmap.org/copyright" className={linkClass}>© OpenStreetMap contributors</a>,{" "}
                <a href="https://opendatacommons.org/licenses/odbl/1-0/" className={linkClass}>ODbL 1.0</a>.
              </p>
            </article>
          </div>
        </main>
      </ReadingShell>
      <SiteFooter />
    </>
  );
}
