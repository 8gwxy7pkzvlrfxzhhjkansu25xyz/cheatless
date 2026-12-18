"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { ACCOUNTS_ENABLED, DISCORD_INVITE_URL } from "@/lib/site";

const links = [
  { href: "/", label: "Home", hideOnPhone: true },
  { href: "/shop", label: "Shop" },
  { href: DISCORD_INVITE_URL, label: "Discord", external: true },
];

function isActive(pathname, href) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Cheatless home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/wordmark-dark.svg" alt="Cheatless" width="936" height="160" />
      </Link>
      <nav className="nav" aria-label="Main">
        {links.map((link) =>
          link.external ? (
            <a key={link.href} href={link.href} className="nav-link" target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ) : (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-link${isActive(pathname, link.href) ? " is-active" : ""}${
              link.hideOnPhone ? " hide-on-phone" : ""
            }`}
            aria-current={isActive(pathname, link.href) ? "page" : undefined}
          >
            {link.label}
          </Link>
          )
        )}
        {!ACCOUNTS_ENABLED ? null : session ? (
          <Link className="btn btn-small" href="/account">
            My account
          </Link>
        ) : (
          <>
            <Link className="nav-link hide-on-phone" href="/login">
              Log in
            </Link>
            <Link className="btn btn-small hide-on-phone" href="/login?mode=signup">
              Create account
            </Link>
            <Link className="btn btn-small show-on-phone" href="/login">
              Log in
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
