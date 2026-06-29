import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'GearGuru India — Table Tennis Price Comparator & AI Advisor',
  description:
    'Compare table tennis equipment prices across all Indian stores. Get AI-powered gear recommendations. Explore setups of Indian pro players like Sharath Kamal and Manika Batra.',
  keywords: 'table tennis India, TT gear price comparison, buy table tennis bat India, Sharath Kamal setup, Manika Batra equipment',
  openGraph: {
    title: 'GearGuru India',
    description: 'Find the right gear. Buy it cheaper.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
