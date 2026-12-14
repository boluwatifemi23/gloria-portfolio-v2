import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gloria Aguedu — Full-Stack Developer, CRM & Revenue Operations",
  description:
    "Gloria Aguedu builds web apps on the MERN stack, CRMs and revenue operations systems that turn enquiries into sales. Based in Lagos.",
  openGraph: {
    title: "Gloria Aguedu — Full-Stack Developer, CRM & Revenue Operations",
    description: "Web apps, CRMs and revenue systems that people actually use.",
    images: ["/gloria.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#5B3DF5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
