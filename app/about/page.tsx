import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/landing/SiteFooter";
import "../walk-pages.css";

export const metadata: Metadata = {
  title: "About — Borkd",
  description:
    "Why Borkd exists, who built it, and what we believe about taking your dog out.",
};

export default function AboutPage() {
  return (
    <>
      <main className="walk-page">
        <header className="walk-hero">
          <div className="spread">
            <div>
              <h1>Why Borkd exists</h1>
              <p>If you’ve ever stood outside a cafe wondering whether “dog-friendly” actually means your dog is welcome, or driven half an hour to a beach only to find a no-dogs sign at the gate, this is for you.</p>
              <p><strong>Borkd is the map we wish existed — built by pup parents, for pup parents.</strong></p>
            </div>
            <Image className="walker" src="/images/hero-illustration.png"
              alt="A man with a backpack walking a running dog" width={526} height={355} preload />
          </div>
        </header>
        <section className="spread story">
          <h2>The problem we kept hitting</h2>
          <div>
            <p>Sydney has plenty of places that are technically dog-friendly. Finding the ones that genuinely are means bouncing between Google Maps, TikTok, Facebook groups, and a couple of friends who happen to own the same breed as you. Photos are old. Reviews don’t mention dogs. Half the time “dog-friendly” just means “tolerated.”</p>
            <p>That’s a lot of homework before what’s meant to be a relaxing outing.</p>
          </div>
        </section>
        <blockquote className="belief">
          <p>“Dog-friendly” should mean <span>actually friendly.</span></p>
          <strong>Not just tolerant.</strong>
        </blockquote>
        <section className="beliefs">
          <h2>What we believe</h2>
          <div className="spread">
            <p>Information is only useful if it’s recent and trusted.</p>
            <p>The people who know best are the people already there with their dogs.</p>
          </div>
        </section>
        <section className="spread story">
          <h2>What we’re building</h2>
          <div>
            <p>A map of dog-friendly Sydney, shaped by the people who actually go there. Walking trails, cafes, beaches, parks — each with what we know about dog access. Hazards from the community, marked on the map when something changes on the ground.</p>
            <p>We’re starting in Sydney because that’s where we live, where our dogs live, and where we know the suburbs by heart. Once it works here, we’ll grow.</p>
          </div>
        </section>
        <section className="spread story">
          <h2>Who’s building it</h2>
          <div>
            <p>A small Sydney team — designers, engineers, founders. Dog people first, builders second. We started Borkd because the version we wanted to use didn’t exist, and the dogs in our lives weren’t getting any younger.</p>
            <p>Every habit, every quirk, every walk where the spot didn’t quite work out — they shaped every decision we made along the way.</p>
          </div>
        </section>
        <section className="walk-close">
          <div className="spread story">
            <h2>Want in?</h2>
            <div>
              <p>We’re early. The first wave of pup parents on Borkd will help shape what it becomes — every spot they add, every review they leave, makes the map sharper for everyone after them.</p>
              <p>Coming soon to the App Store and Google Play. Sydney first.</p>
              <div className="store-pair">
                <p><Image src="/images/store/apple-icon.svg" width={24} height={28} alt="" /><span>Coming soon on the <strong>App Store</strong></span></p>
                <p><Image src="/images/store/playstore-icon.svg" width={24} height={28} alt="" /><span>Coming soon on <strong>Google Play</strong></span></p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
