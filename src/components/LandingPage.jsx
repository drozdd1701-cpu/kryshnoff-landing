import React from 'react';
import Hero from './Hero';
import Trust from './Trust';
import Services from './Services';
import Masters from './Masters';
import Reviews from './Reviews';
import ContactForm from './ContactForm';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white selection:bg-brand-red selection:text-white">
      <Hero />
      <Trust />
      <Services />
      <Masters />
      <Reviews />
      <ContactForm />
      
      <footer className="bg-[#151617] text-gray-400 py-8 text-center text-sm border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <p>© {new Date().getFullYear()} Крышнофф. Все права защищены. Юридическая ответственность застрахована.</p>
        </div>
      </footer>
    </div>
  );
}
