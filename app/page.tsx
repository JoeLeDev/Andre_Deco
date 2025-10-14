'use client'

import { useState } from 'react'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import About from '@/components/About'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import Gallery from '@/components/Gallery'
import FAQ from '@/components/FAQ'
import CTAButtons from '@/components/CTAButtons'
import Contact from '@/components/Contact'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <>
      {/* Skip link pour l'accessibilité */}
      <a href="#accueil" className="skip-link">
        Aller au contenu principal
      </a>
      
      <main className="min-h-screen">
        <Navigation />
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Pricing />
        <Gallery />
        <FAQ />
        <CTAButtons />
        <Contact />
      </main>
    </>
  )
}

