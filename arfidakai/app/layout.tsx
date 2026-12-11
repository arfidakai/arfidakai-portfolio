import type { Metadata } from "next";
import "./styles/index.css";

const siteUrl = "https://arfidakai-portfolio.vercel.app/";
const linkedinUrl = "https://linkedin.com/in/arfidapinata";
const description =
  "Full-stack developer from Indonesia (GMT+7) building production web apps, payment-integrated systems, CMS platforms, and AI-powered features with React, Next.js, TypeScript, and Node.js. Open to remote roles.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Arfida Nuha Pinata · Full-Stack Developer (React, Next.js, Node.js)",
  description,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Arfida Nuha Pinata · Full-Stack Developer (React, Next.js, Node.js)",
    description,
    siteName: "Arfida Nuha Pinata",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Arfida Nuha Pinata · Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arfida Nuha Pinata · Full-Stack Developer (React, Next.js, Node.js)",
    description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="canonical" href={siteUrl} />
      </head>
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Arfida Nuha Pinata",
              jobTitle: "Full-Stack Developer",
              url: siteUrl,
              sameAs: ["https://github.com/arfidakai", linkedinUrl],
              address: {
                "@type": "PostalAddress",
                addressCountry: "Indonesia",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
