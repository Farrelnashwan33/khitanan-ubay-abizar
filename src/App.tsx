import { useState, useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { config } from './data/config';
import LoadingScreen from './components/LoadingScreen';
import Cover from './sections/Cover';
import AudioPlayer from './components/AudioPlayer';
import AmbientParticles from './components/AmbientParticles';
import Hero from './sections/Hero';
import Gallery from './sections/Gallery';
import Video from './sections/Video';
import Countdown from './sections/Countdown';
import EventDetails from './sections/EventDetails';
import Wishes from './sections/Wishes';
import DigitalEnvelope from './sections/DigitalEnvelope';
import Closing from './sections/Closing';
import Footer from './sections/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    // Prevent scrolling when cover is active
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleOpenClick = () => {
    setIsMusicPlaying(true);
  };

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    }, 500);
  };

  return (
    <HelmetProvider>
      <Helmet>
        <title>{config.meta.title}</title>
        <meta name="description" content={config.meta.description} />
        <meta property="og:title" content={config.meta.title} />
        <meta property="og:description" content={config.meta.description} />
        <meta property="og:image" content={config.meta.image} />
        <meta property="og:url" content={config.meta.url} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {!isLoading && (
        <main className="min-h-screen bg-cream font-sans overflow-x-hidden relative">
          {isMusicPlaying && <AmbientParticles />}
          <Cover onOpen={handleOpen} onOpenClick={handleOpenClick} />
          
          {isMusicPlaying && <AudioPlayer isPlaying={isMusicPlaying} />}
          
          {isOpen && (
            <div className="relative z-20">
              <Hero />
              <Gallery />
              <Video />
              <Countdown />
              <EventDetails />
              <DigitalEnvelope />
              <Wishes />
              <Closing />
              <Footer />
            </div>
          )}
        </main>
      )}
    </HelmetProvider>
  );
}

export default App;
