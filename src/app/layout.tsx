import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "Pratarasa | Festival of Flavors",
  description: "A visually stunning landing page for Pratarasa, a traditional Indian dining restaurant in Lingampally, Hyderabad. Experience a Festival of Flavors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
