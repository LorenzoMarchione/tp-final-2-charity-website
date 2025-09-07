import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Statistics from './components/Statistics';
import Campaigns from './components/Campaigns';
import AboutUs from './components/AboutUs';
import Team from './components/Team';
import Testimonial from './components/Testimonial';
import FooterCTA from './components/FooterCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Statistics />
      <Campaigns />
      <AboutUs />
      <Team />
      <Testimonial />
      <FooterCTA />
      <Footer />
    </div>
  );
}

export default App;
