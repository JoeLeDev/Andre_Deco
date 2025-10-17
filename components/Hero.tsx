'use client'

export default function Hero() {
  return (
    <section id="accueil" className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated floral background 
      <div className="floral-bg absolute inset-0"></div>
      <div className="floating-flower flower-1">🌺</div>
      <div className="floating-flower flower-2">🌸</div>
      <div className="floating-flower flower-3">🌹</div>
      <div className="floating-flower flower-4">🌷</div>
      <div className="floating-flower flower-5">💐</div>
      */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="hero-title text-6xl md:text-8xl font-bold mb-6 animate-fade-in">
          Décoration André
        </h1>
        <p className="text-2xl md:text-3xl mb-8 animate-slide-up floral-subtitle">
          🌹 Créons ensemble des moments inoubliables 🌹
        </p>
        <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto animate-slide-up-delay">
          Décoration d'événements sur mesure pour vos mariages, anniversaires et célébrations spéciales
        </p>
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="cta-button bg-white text-lg px-12 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-110 animate-bounce-slow"
        >
          Demander un devis
        </button>
      </div>
      
      {/* Decorative wave */}
      <div className="wave-bottom"></div>
    </section>
  )
}

