import { SocialLinks } from "./SocialLinks";
import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full bg-background-brand px-6 pt-0 pb-12 sm:px-12 md:px-[235px]">
      <div className="mx-auto flex max-w-[1205px] flex-col items-center gap-8 border-t border-border-muted pt-12">
        <p className="text-center font-display italic text-content-secondary text-lg sm:text-xl">
          Good places, found.
        </p>

        {/* Footer nav — text links on one row, social icons on another.
            Previously a single flex-wrap row that broke unpredictably on
            iPhone widths (e.g. 17 Pro Max, ~440 CSS px) by orphaning a
            single social icon to its own line. Splitting into two
            semantic groups makes the wrap deterministic across devices
            and gives mobile users a clearer hierarchy: navigation, then
            social. On sm+ the two groups can merge inline. */}
        <nav
          aria-label="Footer"
          className="flex w-full flex-col items-center gap-3 text-sm text-content-secondary sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-2"
        >
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-6">
            <li>
              <Link href="/about" className="hover:text-content-primary">
                About
              </Link>
            </li>
            <li>
              <Link href="/features" className="hover:text-content-primary">
                Features
              </Link>
            </li>
            <li>
              <Link href="/for-venues" className="hover:text-content-primary">
                For venues
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-content-primary">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-content-primary">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-content-primary">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/delete-account" className="hover:text-content-primary">
                Delete account
              </Link>
            </li>
          </ul>

          <SocialLinks />
        </nav>

        <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <Link
            href="/"
            aria-label="Borkd home"
            className="grid h-12 w-12 place-items-center rounded-full bg-background-accent transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/illustration/vector6-logo.svg"
              alt=""
              width={26}
              height={22}
              className="h-[22px] w-[26px]"
            />
          </Link>

          <div className="flex flex-col items-center gap-1 text-sm text-content-secondary sm:flex-row sm:gap-4">
            <a
              href="mailto:info@borkd.app"
              className="hover:text-content-primary"
            >
              info@borkd.app
            </a>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Sydney, AU</span>
          </div>

          <p className="text-sm tracking-tight text-content-secondary">
            &copy; {year} Borkd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
