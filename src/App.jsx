import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import Orchestration from './pages/Orchestration';
import Payouts from './pages/Payouts';
import Developers from './pages/Developers';
import WhitePapers from './pages/WhitePapers';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/orchestration" element={<Orchestration />} />
        <Route path="/products/payouts" element={<Payouts />} />
        <Route path="/developers" element={<Developers />} />
        <Route path="/white-papers" element={<WhitePapers />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
}
