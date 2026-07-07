import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { AppContainer } from "@/shared/components/app-container";
import "@pizza/ui/globals.css";
import "./app.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Next Pizza",
  description: "Доставка пиццы",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <AppContainer>{children}</AppContainer>
      </body>
    </html>
  );
}
