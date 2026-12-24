import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DeepDive — Daily Knowledge Chain Game',
  description: 'Chain words by their connections. The more creative the link, the higher the score. A new topic every day.',
  openGraph: {
    title: 'DeepDive — Daily Knowledge Chain Game',
    description: 'Chain words by their connections. Creative leaps score more. A new topic every day.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="app-shell">
          {children}
        </div>
      </body>
    </html>
  );
}
