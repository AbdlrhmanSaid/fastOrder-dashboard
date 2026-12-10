import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Reem_Kufi } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import ReactQueryProvider from "@/lib/react-query";

const reem = Reem_Kufi({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-reem",
});

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  title: "طيور أبو عبده الزغوي — لوحة الإدارة",
  description: "لوحة إدارة متجر طيور أبو عبده الزغوي",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${reem.variable} ${plex.variable} antialiased`}>
        <ReactQueryProvider>{children}</ReactQueryProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#fffdf7",
              color: "#1c2a22",
              border: "1px solid #dcd5c4",
              borderRadius: "6px",
            },
          }}
        />
      </body>
    </html>
  );
}
