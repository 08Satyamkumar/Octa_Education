import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import LayoutWrapper from "@/components/LayoutWrapper";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.octaeducations.com"),
  title:
    "Octa Education Consultants - Premier College Discovery & Admission Guidance",
  description:
    "Find your ideal college in India with Octa Education Consultants. Comprehensive search for engineering, medical, law, MBA courses, predictors, comparison tools, and credit card admission guidance.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: "https://www.octaeducations.com",
    siteName: "Octa Education Consultants",
    title:
      "Octa Education Consultants - Premier College Discovery & Admission Guidance",
    description:
      "Find your ideal college in India with Octa Education Consultants. Comprehensive search for engineering, medical, law, MBA courses, predictors, comparison tools, and admission guidance.",
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "Octa Education Consultants",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Octa Education Consultants",
        alternateName: "Octa Education",
        url: "https://www.octaeducations.com",
      },
      {
        "@type": "EducationalOrganization",
        name: "Octa Education Consultants",
        url: "https://www.octaeducations.com",
        logo: "https://www.octaeducations.com/icon-512.png",
        email: "info@octaeducations.com",
        telephone: "+91-9958405406",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "16 & 17, 2nd Floor, Parsvnath Bibhab Plaza, Alpha 1 Commercial Belt",
          addressLocality: "Greater Noida",
          addressRegion: "UP",
          postalCode: "201310",
          addressCountry: "IN",
        },
      },
    ],
  };

  return (
    <html lang="en">
      <body className="antialiased min-h-screen overflow-x-clip bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ThemeProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
