import { useState } from 'react';
import { NavigasiContext } from './context/navigasi';
import ChatModal from './components/common/ChatModal';
import Footer from './components/common/Footer';
import GoogleMaps from './components/common/GoogleMaps';
import Navbar from './components/common/Navbar';
import TombolScroll from './components/common/TombolScroll';
import CtaSection from './components/home-one/CtaSection';
import HomeOne from './pages/HomeOne';
import HomeTwo from './pages/HomeTwo';
import OurYachts from './pages/OurYachts';
import { BlogPage } from './pages/ExtraPages';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import Contact from './pages/Contact';

const halamanTersedia = {
  'home-one': HomeOne,
  'home-two': HomeTwo,
  'our-yachts': OurYachts,
  'destinations': Destinations,
  'destination-details': DestinationDetails,
  'blog': BlogPage,
  'contact': Contact,
};

function App() {
  const [halamanAktif, setHalamanAktif] = useState('home-one');

  const bukaHalaman = (halaman) => {
    setHalamanAktif(halaman);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const Halaman = halamanTersedia[halamanAktif];
  // halaman tanpa peta & CTA di bawahnya: footer langsung mengikuti konten
  const tanpaPetaCta = ['our-yachts', 'destinations', 'destination-details', 'contact'].includes(halamanAktif);

  return (
    <NavigasiContext value={{ halamanAktif, bukaHalaman }}>
      <Navbar />
      <main className="home-layout" key={halamanAktif}>
        <Halaman />
      </main>
      {!tanpaPetaCta && <GoogleMaps />}
      {!tanpaPetaCta && <CtaSection />}
      <Footer />
      <TombolScroll />
      <ChatModal />
    </NavigasiContext>
  );
}

export default App;
