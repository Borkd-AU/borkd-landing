import { SocialLinks } from "./SocialLinks";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p role="navigation" aria-label="Footer">
        <span>Good places, found.</span>
        <a href="/about">About</a>{" "}
        <a href="/features">Features</a>{" "}
        <a href="/for-venues">For venues</a>{" "}
        <a href="/contact">Contact</a>{" "}
        <a href="/privacy">Privacy</a>{" "}
        <a href="/terms">Terms</a>{" "}
        <a href="/safety">Safety</a>{" "}
        <a href="/delete-account">Delete account</a>
        <br />
        <SocialLinks />
      </p>
      <p>
        <a href="mailto:info@borkd.app">info@borkd.app</a> · Sydney, AU
        <br />
        &copy; {new Date().getFullYear()} Borkd. All rights reserved.
      </p>
    </footer>
  );
}
