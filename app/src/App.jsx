import { GiftProvider, useGift } from './context/GiftContext';
import Landing from './components/Landing/Landing';
import Questionnaire from './components/Questionnaire/Questionnaire';
import Loading from './components/Loading/Loading';
import Results from './components/Results/Results';
import './App.css';

function AppContent() {
  const { view } = useGift();

  return (
    <div className="app">
      <div className="app-bg">
        <div className="app-bg-orb app-bg-orb--1"></div>
        <div className="app-bg-orb app-bg-orb--2"></div>
        <div className="app-bg-orb app-bg-orb--3"></div>
      </div>

      {view === 'landing' && <Landing />}
      {view === 'questionnaire' && <Questionnaire />}
      {view === 'loading' && <Loading />}
      {view === 'results' && <Results />}
    </div>
  );
}

function App() {
  return (
    <GiftProvider>
      <AppContent />
    </GiftProvider>
  );
}

export default App;
