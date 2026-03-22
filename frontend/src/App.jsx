import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Predictor from './pages/Predictor';
import Doppelganger from './pages/Doppelganger';
import Intelligence from './pages/Intelligence';
import Momentum from './pages/Momentum';
import PlayerDetail from './pages/PlayerDetail';
import HelpCenter from './pages/HelpCenter';
import SearchResults from './pages/SearchResults';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/intelligence" element={<Intelligence />} />
        <Route path="/predictor" element={<Predictor />} />
        <Route path="/doppelganger" element={<Doppelganger />} />
        <Route path="/momentum" element={<Momentum />} />
        <Route path="/player/:name" element={<PlayerDetail />} />
        <Route path="/support" element={<HelpCenter />} />
        <Route path="/search" element={<SearchResults />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
