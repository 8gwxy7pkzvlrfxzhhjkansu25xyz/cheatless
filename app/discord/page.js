import { DISCORD_INVITE_URL } from "@/lib/site";

export const metadata = {
  title: "Discord | Official Cheatless Server",
  description: "Join the Cheatless Discord server.",
};

export default function DiscordPage() {
  const ready = Boolean(DISCORD_INVITE_URL);

  return (
    <section className="section page-section">
      <div className="discord-panel">
        <div className="discord-copy">
          <h1>Join the Cheatless Discord</h1>
          <p>
            The server is where updates are posted first and where you can ask questions
            before and after you buy.
          </p>
          <ul className="check-list">
            <li>Announcements about new products and updates</li>
            <li>Help from the community and the team</li>
            <li>A place to share feedback</li>
          </ul>
          {ready ? (
            <a className="btn" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
              Join the server
            </a>
          ) : (
            <button type="button" className="secondary" disabled>
              Invite link coming soon
            </button>
          )}
        </div>
        <div className="discord-art" aria-hidden="true">
          <span>#</span>
        </div>
      </div>
    </section>
  );
}
