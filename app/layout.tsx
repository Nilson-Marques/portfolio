import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nilson Marques | Cybersecurity Portfolio",
  description:
    "Cybersecurity labs and learning notes from Nilson Marques, an aspiring security analyst based in Malta.",
  keywords: ["front-end developer", "React", "Next.js", "TypeScript", "cybersecurity", "Malta"],
  authors: [{ name: "Nilson Marques do Nascimento" }],
  openGraph: {
    title: "Nilson Marques | Cybersecurity Portfolio",
    description: "Cybersecurity labs and learning notes from Nilson Marques.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
