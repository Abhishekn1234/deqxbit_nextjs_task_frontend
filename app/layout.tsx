import type { Metadata } from "next";
import Layout from "@/components/layout/Layout";
import "./globals.css";
import Providers from "@/components/queryclientprovider/queryclientprovider";

export const metadata: Metadata = {
  title: "LocalMeet",
  description: "Discover and join local meetup events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
        <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}