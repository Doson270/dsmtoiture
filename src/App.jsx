import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
// Nous créerons ces pages juste après !
import Home from './pages/Home';
import Devis from './pages/Devis';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/devis" element={<Devis />} />
        </Routes>
      </main>
      {/* Nous ajouterons le Footer plus tard */}
    </div>
  );
}

export default App;