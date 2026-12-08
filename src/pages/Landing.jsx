import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import FeaturesStrip from '../components/FeaturesStrip';
import Faq from '../components/Faq';
import CtaBanner from '../components/CtaBanner';
import Footer from '../components/Footer';

export default function Landing() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-bg-base text-text-primary"
    >
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyChooseUs />
        <FeaturesStrip />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </motion.div>
  );
}
