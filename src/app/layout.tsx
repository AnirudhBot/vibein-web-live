import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Vibein - Connect with Musicians. Create Together.",
  description: "Join the waitlist for Vibein - the networking app for Indian musicians.",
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
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
