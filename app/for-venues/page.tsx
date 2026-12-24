import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/landing/SiteFooter";
import "../walk-pages.css";

export const metadata: Metadata = {
  title: "For venues — Borkd",
  description:
    "Get found by Sydney's dog owners. Be one of the first venues on Borkd.",
};

export default function ForVenuesPage() {
  return (
    <>
      <main className="walk-page venues">
        <header className="walk-hero">
          <div className="spread">
            <div>
              <h1>Get found by Sydney’s pup parents</h1>
              <p>Borkd is a map of dog-friendly places, shaped by the people who actually go there. Cafes that go above and beyond. Parks with proper amenities. Beaches that genuinely welcome dogs. If you run a venue that fits, we’d love you on the map.</p>
              <VenueLink />
            </div>
            <figure className="cafe">
              <Image src="/walk/assets/biscuit.webp" alt="" width={800} height={450} sizes="(max-width: 540px) 85vw, 450px" preload />
              <figcaption>
                <b>Sample</b>
                <strong>Trellis &amp; Pour Coffee</strong>
                Cafe
                <span>Reported as dog-friendly</span>
              </figcaption>
            </figure>
          </div>
        </header>
        <section className="examples">
          <h2>What being on Borkd looks like</h2>
          <div>
            <article>
              <figure>
                <div className="cafe-map" role="img" aria-label="Sample map with Trellis & Pour Coffee selected. Cafe. Reported as dog-friendly.">
                  <span>Trellis &amp; Pour Coffee</span>
                  <Image src="/walk/assets/biscuit.webp" alt="" width={800} height={450} sizes="310px" />
                  <strong>Trellis &amp; Pour Coffee</strong>
                  <small>Cafe</small>
                </div>
              </figure>
              <h3><span>01</span> Real visibility, with intent</h3>
              <p>Pup parents open Borkd to find somewhere to take their dog. They’re choosing, not browsing.</p>
            </article>
            <article>
              <figure>
                <div className="summary-card">
                  <strong>Trellis &amp; Pour Coffee</strong>
                  <span>Reported as dog-friendly</span>
                  <small>Open daily 7 am – 3 pm</small>
                  <p>Dogs on lead are welcome at the footpath tables and in the rear courtyard. Two water bowls are kept beside the front bench. You can order at the side window without going inside. Dogs are not allowed inside the café.</p>
                  <small>Sources checked 21 Dec 2026</small>
                  <small>Borkd wrote this with AI. It can be wrong or out of date. Check with the venue or council, and follow the signs.</small>
                </div>
              </figure>
              <h3><span>02</span> A place page built for what actually matters</h3>
              <p>Dog access, opening hours and a short summary of what is known — the details dog owners care about.</p>
            </article>
            <article>
              <figure>
                <Image src="/walk/assets/feature-pawprint.jpg" alt="Sample pawprint by Biscuit about the water bowls at the café" width={310} height={292} />
              </figure>
              <h3><span>03</span> Trust signals built in</h3>
              <p>Reviews from real dog owners, and the date the sources were checked.</p>
            </article>
          </div>
          <p>Design previews with sample data. Borkd is not in the stores yet.</p>
        </section>
        <section className="spread partners">
          <Image src="/images/girl-at-cafe.svg" alt="" width={297} height={315} />
          <div>
            <h2>We’re building this with venues, not just for them</h2>
            <p>We’re early. The first venues on Borkd will help shape what the platform becomes for businesses — what info matters, what features earn their keep, what we should never build.</p>
            <p>If that sounds like you, get in touch.</p>
          </div>
        </section>
        <section className="walk-close">
          <div className="spread story">
            <h2>Get in touch</h2>
            <div>
              <p>Email <a href="mailto:info@borkd.app?subject=Borkd%20%E2%80%94%20venue%20interest">info@borkd.app</a> with a quick note about your venue. We’ll reply by email.</p>
              <VenueLink />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function VenueLink() {
  return <a className="venue-link" href="mailto:info@borkd.app">Email us about your venue</a>;
}
