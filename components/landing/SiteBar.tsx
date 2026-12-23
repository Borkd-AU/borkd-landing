"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { SocialLinks } from "./SocialLinks";

const pages = [
  ["/about", "About"],
  ["/features", "Features"],
  ["/for-venues", "For venues"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/delete-account", "Delete account"],
];

export function SiteBar() {
  const pathname = usePathname();
  const links = pages.map(([href, label]) => (
    <a key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
      {label}
    </a>
  ));

  return (
    <header className="site-bar">
      <a href="/" className="mark" aria-label="Borkd, back to the start">
        <Image src="/walk/assets/logo-mark-white.svg" alt="" width={36} height={32} />
        <span>borkd</span>
      </a>
      <nav className="bar-links" aria-label="Main">{links}</nav>
      <button type="button" popoverTarget="site-menu">Menu</button>
      <nav id="site-menu" popover="auto" aria-label="Main">
        {links}
        <SocialLinks />
      </nav>
    </header>
  );
}
