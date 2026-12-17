import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundGlow from '../components/common/BackgroundGlow';
import ToastProvider from '../components/ToastProvider';

export const metadata = {
  title: "Vivek Chaurasiya | MERN Stack Developer",
  description:
    "Official portfolio of Vivek Chaurasiya, MERN Stack Developer.",
  keywords: ["Vivek Chaurasiya", "MERN Stack Developer", "React Developer", "Node.js Developer", "Full Stack Engineer", "Portfolio"],
  authors: [{ name: "Vivek Chaurasiya" }],
  icons: {
    icon: '/icon.png?v=3',
    shortcut: '/icon.png?v=3',
    apple: '/icon.png?v=3',
  },
  openGraph: {
    title: "Vivek Chaurasiya | MERN Stack Developer",
    description: "Official portfolio of Vivek Chaurasiya, MERN Stack Developer.",
    type: "website",
  },
  verification: {
    google: "zeZ66kVReUv3Gy2wd4XDPH9yd2QD5ylwMDzD1v1b_yI",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wdth,wght@100,300..800&family=Roboto:wght@100..900&family=Fira+Code:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#fcfefd] text-gray-900 selection:bg-emerald-600 selection:text-white overflow-x-hidden font-sans relative flex flex-col justify-between">
        <BackgroundGlow />
        <Navbar />
        <main className="relative z-10 flex-1 pt-20 sm:pt-24 overflow-x-hidden">
          {children}
        </main>
        <Footer />
        <ToastProvider />
      </body>
    </html>
  );
}
