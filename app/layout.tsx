import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web3 Carnival — The future is a group project.",
  description:
    "A global gathering of the minds building what comes next. Big ideas. Real connections. One unforgettable Carnival.",
  metadataBase: new URL("https://web3-two-chi.vercel.app"),
  openGraph: {
    title: "Web3 Carnival — The future is a group project.",
    description:
      "Onchain ideas. Offline energy. Born in India, connected to the world.",
    url: "https://web3-two-chi.vercel.app/",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
