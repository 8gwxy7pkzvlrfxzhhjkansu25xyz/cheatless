// Soft blue glow behind the whole site. Fixed to the window so it can never be cut off by a box.
export default function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient-glow" />
      <span className="ambient-grid" />
    </div>
  );
}
