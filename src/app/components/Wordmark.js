export default function Wordmark({ className = "" }) {
  return (
    <div className={className} aria-label="Cheatless" style={{ position: "relative", display: "inline-block", fontWeight: 800, letterSpacing: "-0.06em", fontSize: "2rem", lineHeight: 1 }}>
      <span>cheat</span><span>less</span>
      <span aria-hidden="true" style={{ position: "absolute", left: 0, top: "50%", width: "52%", height: 2, background: "currentColor", transform: "rotate(-8deg)", transformOrigin: "left center" }} />
    </div>
  );
}
