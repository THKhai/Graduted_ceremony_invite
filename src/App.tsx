import Hero from './components/Hero';
import InfoSection from './components/InfoSection';
import RSVPForm from './components/RSVPForm';
import { ConfettiEffect } from './components/ConfettiEffect';

function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-gold-200">
      <ConfettiEffect />
      <Hero />
      <InfoSection />
      <RSVPForm />
    </main>
  );
}

export default App;
