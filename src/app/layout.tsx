import type { Metadata } from "next";
import { Urbanist, Nunito } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--body-color-font',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--heading-font',
});

export const metadata: Metadata = {
  title: {
    absolute: '',
    default: 'Niotech - Saas & App Landing Page NextJS Template',
    template: '%s | Niotech - Saas & App Landing Page NextJS Template',
  },
  description: 'Niotech - Saas & App Landing Page NextJS Template',
  openGraph: {
    title: 'Niotech - Saas & App Landing Page NextJS Template',
    description: 'Niotech - Saas & App Landing Page NextJS Template',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <meta name="author" content="Themeservices" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${urbanist.variable} ${nunito.variable} min-h-full flex flex-col font-sans text-gray-700 bg-white`}>
        {children}
      </body>
    </html>
  );
}
