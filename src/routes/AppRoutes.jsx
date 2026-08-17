import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Pages
import Home from '../pages/Home';
import Services from '../pages/Services';
import Technology from '../pages/Technology';
import LiveTracking from '../pages/LiveTracking';
import Quote from '../pages/Quote';
import Survey from '../pages/Survey';
import Reviews from '../pages/Reviews';
import About from '../pages/About';
import Contact from '../pages/Contact';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/technology" element={<Technology />} />
      <Route path="/tracking" element={<LiveTracking />} />
      <Route path="/quote" element={<Quote />} />
      <Route path="/survey" element={<Survey />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}
