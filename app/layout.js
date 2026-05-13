import './globals.css';
import FloatingNavbar from '@/components/site/FloatingNavbar';
import Footer from '@/components/site/Footer';
import LenisProvider from '@/components/site/LenisProvider';
import { Toaster } from '@/components/ui/sonner';

export const metadata = {
  title: 'MJKYP — Digital Sanctuary for Kriya Yoga & Inner Awakening',
  description: 'Mahavatar Jyotirling Kriya Yoga Parampara — a digital sanctuary for satsang, kriya, and the timeless lineage of Himalayan Kriya Yogi Abhijitnath Dada.',
  openGraph: { title: 'MJKYP — Digital Sanctuary', description: 'Return to the silence already breathing you.' }
};

const App = ({ children }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-paper text-foreground antialiased">
        <LenisProvider>
          <FloatingNavbar />
          <main className="pt-0">{children}</main>
          <Footer />
          <Toaster />
        </LenisProvider>
      </body>
    </html>
  );
};

export default App;
