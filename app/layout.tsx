import type {Metadata} from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yo Te Apoyo | Psicología & Acompañamiento Neurodivergente — Daniela Romero',
  description: 'Espacio de acompañamiento psicológico, psicoterapia neuroafirmativa (TEA/EA) en niños, jóvenes y adultos. Atención presencial en La Serena y online en todo Chile.',
  openGraph: {
    title: 'Yo Te Apoyo | Psicología Clínica & Acompañamiento TEA/EA',
    description: 'Atención psicológica profesional y neuroafirmativa en La Serena y online.',
    type: 'website',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FAF7F2] text-[#2B231F] selection:bg-[#D4A359]/20 selection:text-[#2B231F]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
