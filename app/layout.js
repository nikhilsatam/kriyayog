import './globals.css';
import FloatingNavbar from '@/components/site/FloatingNavbar';
import Footer from '@/components/site/Footer';
import LenisProvider from '@/components/site/LenisProvider';
import LotusBackground from '@/components/site/LotusBackground';
import { Toaster } from '@/components/ui/sonner';

export const metadata = {
  title: 'Abhijitnath Dada — Digital Sanctuary for Kriya Yoga & Inner Awakening',
  description: 'Mahavatar Jyoti Kriya Yog Parivar — a digital sanctuary for satsang, kriya, and the timeless lineage of Himalayan Kriya Yogi Abhijitnath Dada.',
  openGraph: { title: 'Abhijitnath Dada — Digital Sanctuary', description: 'Return to the silence already breathing you.' }
};

const App = ({ children }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen text-foreground antialiased">
        <LotusBackground />
        <div className="relative" style={{ zIndex: 1 }}>
          <LenisProvider>
            <FloatingNavbar />
            <main className="pt-0">{children}</main>
            <Footer />
          </LenisProvider>
          <Toaster />
        </div>
      </body>
    </html>
  );
};

export default App;
