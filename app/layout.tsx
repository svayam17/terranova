import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Inter } from "next/font/google";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";
import { Cursor } from "@/components/motion";
import JsonLd from "@/components/JsonLd";
import EnquiryCard from "@/components/EnquiryCard";
import { organizationJsonLd, site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const defaultDescription =
  "Terra Nova sources and imports wood flooring, decking, cladding, carpet, mosaics and marble for hotels and developments in India. 25+ years, 12+ countries.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Imported Flooring & Finishing Materials Sourcing in India | Terra Nova",
    template: "%s | Terra Nova"
  },
  description: defaultDescription,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: "Terra Nova | Project-led sourcing of flooring and finishing materials",
    description: defaultDescription,
    images: [{ url: `${site.url}${site.ogImage}`, width: 2200, height: 1467, alt: "Hyatt Regency Dehradun, a Terra Nova project" }]
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <Script id="extension-attribute-cleanup" strategy="beforeInteractive">
          {`
            (function () {
              function cleanBisAttributes(root) {
                var elements = [root].concat(Array.prototype.slice.call(root.querySelectorAll ? root.querySelectorAll("*") : []));
                elements.forEach(function (element) {
                  if (!element || !element.attributes) return;
                  Array.prototype.slice.call(element.attributes).forEach(function (attribute) {
                    if (attribute.name.indexOf("bis_") === 0) {
                      element.removeAttribute(attribute.name);
                    }
                  });
                });
              }
              cleanBisAttributes(document.documentElement);
              var observer = new MutationObserver(function (mutations) {
                mutations.forEach(function (mutation) {
                  if (mutation.type === "attributes" && mutation.attributeName && mutation.attributeName.indexOf("bis_") === 0) {
                    mutation.target.removeAttribute(mutation.attributeName);
                  }
                  mutation.addedNodes.forEach(function (node) {
                    if (node.nodeType === 1) cleanBisAttributes(node);
                  });
                });
              });
              observer.observe(document.documentElement, { attributes: true, childList: true, subtree: true });
              window.addEventListener("load", function () {
                window.setTimeout(function () { observer.disconnect(); }, 1500);
              });
            })();
          `}
        </Script>
      </head>
      <body className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
        <JsonLd data={organizationJsonLd()} />
        <SmoothScroll />
        <Cursor />
        <PageTransition>{children}</PageTransition>
        <EnquiryCard />
      </body>
    </html>
  );
}
