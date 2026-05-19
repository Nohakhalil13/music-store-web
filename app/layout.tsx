import "./globals.css";
import Navbar from "@/src/components/Navbar";
import AuthProvider from "@/src/components/AuthProvider"; // 1. Import el provider

export const metadata = {
  title: "Premium Music Store",
  description: "Discover and buy the best music",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          <Navbar />
          <main className="max-w-7xl mx-auto w-full">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}