import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import UPI from './pages/UPI';
import IMPS from './pages/IMPS';
import NEFT from './pages/NEFT';
import International from './pages/International';
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="upi" element={<UPI />} />
        <Route path="imps" element={<IMPS />} />
        <Route path="neft" element={<NEFT />} />
        <Route path="international" element={<International />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;
