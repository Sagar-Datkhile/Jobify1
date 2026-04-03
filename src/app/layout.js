import './globals.css';
import Navbar from '@/components/Navbar';
import { Toaster } from "@/components/ui/sonner";
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata = {
  title: 'Jobify - AI Powered Job Portal',
  description: 'Find your dream job with AI-powered resume builder, ATS scoring, and recommendations.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 selection:bg-blue-500 selection:text-white`}>
        <Navbar />
        <main className="flex-1 flex flex-col w-full h-full pt-16">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
