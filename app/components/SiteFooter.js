import Link from "next/link";
import { ACCOUNTS_ENABLED, DISCORD_INVITE_URL } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>&copy; 2026 Cheatless</span>
      <nav aria-label="Footer">
        <Link href="/shop">Shop</Link>
        <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
          Discord
        </a>
        {ACCOUNTS_ENABLED && <Link href="/login">Log in</Link>}
      </nav>
    </footer>
  );
}
