import "./globals.css";
import Providers from "./components/Provider";
import Header from "../components/header/header";

export const metadata = {
  title: "Disha Vishwakarma | Full Stack Developer",
  description: "Premium Full Stack Developer Portfolio",
  openGraph: {
    title: "Disha Vishwakarma Portfolio",
    description: "Frontend | Backend | Full Stack Developer",
    url: "https://yourdomain.vercel.app",
    siteName: "Disha Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <Header />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}