import { Suspense, lazy } from 'react';
import Header from './components/layout/Header';
import OurJourney from './components/sections/OurJourney';

const OurValues = lazy(() => import('./components/sections/OurValues'));
const OurAchievements = lazy(() => import('./components/sections/OurAchievements'));
const EstateinExperience = lazy(() => import('./components/sections/EstateinExperience'));
const EstateinTeam = lazy(() => import('./components/sections/EstateinTeam'));
const OurClients = lazy(() => import('./components/sections/OurClients'));
const StartJourney = lazy(() => import('./components/sections/StartJourney'));
const Footer = lazy(() => import('./components/layout/Footer'));

function App() {
  return (
    <div className="w-full min-h-screen">
      <Header />
      <OurJourney />
      <Suspense fallback={<div className="flex items-center justify-center p-10 text-white min-h-[200px]">Loading...</div>}>
        <OurValues />
        <OurAchievements />
        <EstateinExperience />
        <EstateinTeam />
        <OurClients />
        <StartJourney />
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
