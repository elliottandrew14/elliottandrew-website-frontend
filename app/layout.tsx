import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elliott Andrew",
  description: "Creative works archive by Elliott Andrew",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="fixed bottom-6 left-0 right-0 flex justify-center text-[10px] text-[#999]">
          <p>© {new Date().getFullYear()} Elliott Andrew</p>
        </footer>
      </body>
    </html>
  );
}
