import type { Metadata } from 'next';
import Image from 'next/image';
import './globals.css';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'EcoTrack',
  description: 'Smart Waste Management System',
};

/**
 * RootLayout is the main layout component for the entire application.
 * It sets up the HTML structure, global styles, fonts, and theme provider.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Find the background image from the placeholder data.
  const bgImage = PlaceHolderImages.find((img) => img.id === 'app-background');

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to Google Fonts for performance. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Import the 'Inter' font. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased', 'min-h-screen bg-background font-sans')}>
        {/* ThemeProvider handles light/dark mode switching. */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {bgImage && (
            <Image
              src={bgImage.imageUrl}
              alt={bgImage.description}
              fill
              className="-z-50 object-cover opacity-20"
              data-ai-hint={bgImage.imageHint}
            />
          )}
          <div className="relative flex min-h-screen flex-col">
            {children}
          </div>
          {/* Toaster is the component that displays toast notifications. */}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
