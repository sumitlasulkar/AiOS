import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext"; // IMPORT ADD KIYA
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AIOS Shield | The Cyber Ecosystem",
  description: "Next-Generation Cybersecurity, Threat Detection, and Community Hub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body 
        className="bg-[#050505] text-white overflow-hidden h-full font-sans"
        suppressHydrationWarning
      >
        <Script src="https://js.puter.com/v2/" strategy="beforeInteractive" />

        {/* AUTH PROVIDER SE WRAP KIYA HAAI */}
        <AuthProvider>
          <div className="flex h-screen w-full">
            <Sidebar />

            <div className="flex-1 flex flex-col h-screen md:ml-72 pb-20 md:pb-0 transition-all duration-300">
              <Navbar />

              <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                  {children}
                </div>
              </main>
            </div>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}