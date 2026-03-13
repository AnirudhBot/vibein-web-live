import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vibein - Connect with Musicians. Create Together.",
  description: "Join the waitlist for Vibein - the future of music collaboration. Connect with musicians worldwide and create together.",
  keywords: ["music", "collaboration", "musicians", "jam", "create", "vibein"],
  openGraph: {
    title: "Vibein - Connect with Musicians. Create Together.",
    description: "Join the waitlist for Vibein - the future of music collaboration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
