import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import Festive from "./components/Festive";
import PageLoader from "./components/PageLoader";
import Ambient from "./components/Ambient";
import RouteProgress from "./components/RouteProgress";
import ScrollFX from "./components/ScrollFX";

export const metadata = {
  title: "Cheatless",
  description: "Software from Cheatless. Shop for CS2, Roblox and Rust, and join the Discord.",
};

export const viewport = {
  themeColor: "#0B0B0C",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks a full page load so the intro animation plays only then, not on every click. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js','first-load');setTimeout(function(){document.documentElement.classList.remove('first-load')},3000)",
          }}
        />
      </head>
      <body>
        <Ambient />
        <RouteProgress />
        <ScrollFX />
        <PageLoader />
        <Festive />
        <SiteHeader />
        <div className="content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
