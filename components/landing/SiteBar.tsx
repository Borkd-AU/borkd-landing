"use client";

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
        <span>borkd</span>
      </a>
      <nav className="bar-links" aria-label="Main">{links.slice(0, 4)}</nav>
      <button type="button" popoverTarget="site-menu">Menu</button>
      <nav id="site-menu" popover="auto" aria-label="Menu">
        {links}
        <SocialLinks />
      </nav>
    </header>
  );
}
