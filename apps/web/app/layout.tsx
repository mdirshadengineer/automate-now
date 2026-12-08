import '@automate-now/ui/globals.css';
import { cn } from '@automate-now/ui/lib/utils';
import { Geist, Geist_Mono, Noto_Sans } from 'next/font/google';

import { ThemeProvider } from '@/components/theme-provider';

const notoSansHeading = Noto_Sans({ subsets: ['latin'], variable: '--font-heading' });

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        'antialiased',
        fontMono.variable,
        'font-sans',
        geist.variable,
        notoSansHeading.variable,
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
