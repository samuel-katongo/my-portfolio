
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geist = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "My Portfolio",
    description: "My personal portfolio website",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${geist.variable} ${geistMono.variable}`}>
                <Navbar />

                {children}

                <Footer />
            </body>
        </html>
    );
}
