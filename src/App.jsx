import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import RequestQuote from './pages/RequestQuote';
import RequestAppointment from './pages/RequestAppointment';
import Hiring from './pages/Hiring';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/quote" element={<RequestQuote />} />
          <Route path="/appointment" element={<RequestAppointment />} />
          <Route path="/hiring" element={<Hiring />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
