import { Kanit } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";
import BookTicket from "@/components/bookTicket";


const kanitSans = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  preload: true,
  fetchPriority: 'high',
});

export const metadata = {
  title: "The Trading Carnival",
  description: "The premier event for professionals across various industries who are passionate about innovation, technology, and leadership. Over the course.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${kanitSans.variable} `}>
      <body>
        {children}
        <BookTicket />
        <Footer />
      </body>
    </html>
  );
}
