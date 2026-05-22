import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DrawLot from './pages/DrawLot';
import Bazi from './pages/Bazi';
import Tarot from './pages/Tarot';
import NameTest from './pages/NameTest';
import Dream from './pages/Dream';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/draw-lot" element={<DrawLot />} />
      <Route path="/bazi" element={<Bazi />} />
      <Route path="/tarot" element={<Tarot />} />
      <Route path="/name-test" element={<NameTest />} />
      <Route path="/dream" element={<Dream />} />
    </Routes>
  );
}

export default App;
