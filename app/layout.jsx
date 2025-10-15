import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Layout/Footer";
import Header from "@/components/Layout/Header";
import Banner from "@/components/Layout/Banner";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata = {
  title: "Bano Qabil Alkhidmat",
  description: "Join Bano Qabil and get skilled to dominate the tech world.",
  icons: {
    icon: "/bano-qabil.png", // or "/favicon.png"
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex flex-col min-h-screen " >
      <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={8}
          containerClassName=""
          containerStyle={{}}
          toastOptions={{
            // Define default options
            className: '',
            duration: 5000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            // Default options for specific types
            success: {
              duration: 4000,
              theme: {
                primary: 'green',
                secondary: 'black',
              },
            },
            error: {
              duration: 6000,
              theme: {
                primary: 'red',
                secondary: 'black',
              },
            },
          }}
        />
        <Header />
        <Banner />
        <main className="relative overflow-hidden">
          <div className="w-[500px]  h-[600px] blur-xl  rounded-full opacity-30 z-[-10] bg-gradient-to-r absolute top-300 -left-50 from-[#19FFE7] to-[#19FFE7]"></div>
          <div className="w-[500px]  h-[600px] blur-xl  rounded-full opacity-30 z-[-10] bg-gradient-to-r absolute top-30 -right-50 from-[#19FFE7] to-[#19FFE7]"></div>

          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
