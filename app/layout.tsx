import type { Metadata } from "next";
import { Poppins, Karla, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";

const poppins = Poppins({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ["latin"],
    variable: "--font-poppins",
});

const karla = Karla({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ["latin"],
    variable: "--font-karla",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "Arcep - Autorité de régulation des communications électroniques",
    description: "Site web pour les consommateurs - Services de télécommunications accessibles et de qualité",
};

import { FooterProvider } from "@/components/providers/FooterProvider";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" className="overflow-x-hidden">
            <body
                className={`${poppins.variable} ${karla.variable} ${inter.variable} antialiased overflow-x-hidden`}
            >
                <FooterProvider>
                    <Header />
                    {children}
                    <Footer />
                    <ScrollToTopButton />
                </FooterProvider>
            </body>
        </html>
    );
}
