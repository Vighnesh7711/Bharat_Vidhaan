import React from 'react';
import Header from '../components/Header';
import ImageSlider from '../components/ImageSlider';
import GameCards from '../components/GameCards';
import AboutUs from '../components/AboutUs';
import Footer from '../components/Footer';

function Dashboard() {
  return (
    <div>
      <Header />
      <ImageSlider />
      <GameCards />
      <AboutUs />
      <Footer />
    </div>
  );
}

export default Dashboard;