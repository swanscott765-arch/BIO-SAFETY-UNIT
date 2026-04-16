import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PEBFO | Maintain Absolute Sterility',
  description: 'PROHIBIT THE EXCHANGE OF BODILY FLUIDS BETWEEN ORGANISMS.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="antialiased bg-[#f8f9fa] text-[#1a1a1a] selection:bg-[#ff4136] selection:text-white" style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
