import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Container } from '@/components/ui/Container';
import { AppTabBar } from '@/components/shared-components/AppTabBar';
import { MESSAGES } from '@/constants/messages';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: MESSAGES.APP.TITLE,
  description: MESSAGES.APP.TAGLINE,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Container>
          {children}
        </Container>
        <AppTabBar />
      </body>
    </html>
  );
}
