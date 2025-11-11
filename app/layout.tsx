import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Maroctravel - Guía completa para viajar por libre a Marruecos",
    template: "%s | Maroctravel"
  },
  description: "Descubre cómo viajar por Marruecos por tu cuenta. Rutas, presupuestos, consejos locales y todo lo que necesitas para tu aventura. +5000 viajeros confían en nosotros.",
  keywords: ["Marruecos", "viajar a Marruecos", "Marruecos por libre", "viaje Marruecos", "rutas Marruecos", "presupuesto Marruecos", "guía Marruecos"],
  authors: [{ name: "Maroctravel" }],
  creator: "Maroctravel",
  publisher: "Maroctravel",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://maroctravel.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Maroctravel - Guía completa para viajar por libre a Marruecos",
    description: "Descubre cómo viajar por Marruecos por tu cuenta. Rutas, presupuestos y consejos locales.",
    url: "https://maroctravel.com",
    siteName: "Maroctravel",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maroctravel - Viaja por libre a Marruecos",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maroctravel - Guía completa para viajar por libre a Marruecos",
    description: "Descubre cómo viajar por Marruecos por tu cuenta. Rutas, presupuestos y consejos locales.",
    images: ["/og-image.jpg"],
    creator: "@maroctravel",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
