import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Services from './components/Services/Services';
import Gallery from './components/Gallery/Gallery';
import BookingSection from './components/Booking/BookingSection';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <Router>
      <Layout>
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Gallery />
        <BookingSection />
        <Footer />
      </Layout>
    </Router>
  );
}

export default App;
