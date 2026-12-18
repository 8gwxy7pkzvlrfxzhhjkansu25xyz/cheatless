"use client";

import { usePathname } from "next/navigation";

// A thin blue line that sweeps across the top each time the page changes.
export default function RouteProgress() {
  const pathname = usePathname();
  return <div key={pathname} className="route-bar" aria-hidden="true" />;
}
