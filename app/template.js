// A template re-mounts on every page change, so this wrapper replays its entrance each time.
export default function Template({ children }) {
  return <div className="page-enter">{children}</div>;
}
