import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NowShowing from './components/NowShowing';
import Trailers from './components/Trailers';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-white font-body">
      <Navbar />
      <Hero />
      <NowShowing />
      <Trailers />
      <Footer />
    </div>
  );
}
