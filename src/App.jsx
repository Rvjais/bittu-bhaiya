import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ProductGrid from './components/ProductGrid/ProductGrid';
import AlsoBuy from './components/AlsoBuy/AlsoBuy';
import FeatureBanner from './components/FeatureBanner/FeatureBanner';
import WhyABBrothers from './components/WhyABBrothers/WhyABBrothers';
import PopularCalculators from './components/PopularCalculators/PopularCalculators';
import PBAdvantage from './components/PBAdvantage/PBAdvantage';
import AppDownload from './components/AppDownload/AppDownload';
import Testimonials from './components/Testimonials/Testimonials';
import Partners from './components/Partners/Partners';
import HelpSection from './components/HelpSection/HelpSection';
import GroupBrands from './components/GroupBrands/GroupBrands';
import Footer from './components/Footer/Footer';
import WhatsAppWidget from './components/WhatsAppWidget/WhatsAppWidget';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <ProductGrid />
        <AlsoBuy />
        <FeatureBanner />
        <WhyABBrothers />
        <PopularCalculators />
        <PBAdvantage />
        <AppDownload />
        <Testimonials />
        <Partners />
        <HelpSection />
        <GroupBrands />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

export default App;
