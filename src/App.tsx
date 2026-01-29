import Header from './components/Header';
import OurJourney from './components/OurJourney';
import OurValues from './components/OurValues';
import OurAchievements from './components/OurAchievements';
import EstateinExperience from './components/EstateinExperience';
import EstateinTeam from './components/EstateinTeam';
import OurClients from './components/OurClients';
import StartJourney from './components/StartJourney';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full min-h-screen">
      <Header />
      <OurJourney />
      <OurValues />
      <OurAchievements />
      <EstateinExperience />
      <EstateinTeam />
      <OurClients />
      <StartJourney />
      <Footer />
    </div>
  );
}

export default App;
