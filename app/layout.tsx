import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Monitoring Armada Sugar TTS",
  description: "Rekap kendaraan dinas yang sedang bertugas di lapangan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${ibmPlexSans.className} bg-slate-200 text-slate-800 antialiased`}>
        <div className="mx-auto min-h-screen max-w-md bg-slate-50 shadow-xl relative flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}