import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { photos } from "../content/photos";
import { profile } from "../content/profile";
import { Atmosphere } from "./components/atmosphere";
import { publicPath } from "./components/format";
import { Header } from "./components/header";
import { Navigation, SiteLink } from "./components/navigation";
import "./styles/theme.css";
import "./styles/common.css";
import "./styles/navigation.css";
import "./styles/home.css";
import "./styles/pages.css";

const display = localFont({
  src: "../public/fonts/bricolage.woff2",
  variable: "--bricolage",
  weight: "200 800",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});
const voice = localFont({
  src: "../public/fonts/fraunces-italic.woff2",
  variable: "--fraunces",
  style: "italic",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});
const mono = localFont({
  src: "../public/fonts/geist-mono.woff2",
  variable: "--geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.PAGES_URL ?? `http://localhost:${process.env.PORT ?? 3000}`),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.fullName}, AI engineer at Sawala based in ${profile.city}, Indonesia. Explore his work with Cognigy and his backend projects for Muslim 101 and MyWorkSpace.`,
  icons: {
    icon: [
      { url: publicPath("/meta/favicon.ico"), sizes: "any" },
      { url: publicPath("/meta/favicon-16x16.png"), sizes: "16x16", type: "image/png" },
      { url: publicPath("/meta/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: publicPath("/meta/favicon-32x32.png"),
  },
  openGraph: {
    siteName: profile.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/meta/share.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.role}, ${profile.city}, ${profile.country}`,
      },
    ],
  },
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#050b15" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`js ${display.variable} ${voice.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div id="top" />
        <Navigation>
          <Atmosphere />
          <Header hasPhotos={photos.length > 0} />
          {children}
          <footer className="wrap footer">
            <p className="mono">{profile.fullName}</p>
            <nav aria-label="Legal">
              <SiteLink href="/legal" className="mono">
                Legal
              </SiteLink>
              <SiteLink href="/privacy" className="mono">
                Privacy
              </SiteLink>
              <span className="mono">© {new Date().getFullYear()}</span>
              <SiteLink href="#top" className="mono">
                Back to top ↑
              </SiteLink>
            </nav>
          </footer>
        </Navigation>
      </body>
    </html>
  );
}
