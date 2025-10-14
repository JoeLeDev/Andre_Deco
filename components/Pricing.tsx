'use client'

import { useState } from 'react'

interface Package {
  name: string
  price: string
  description: string
  features: string[]
  popular?: boolean
  icon: string
  color: string
}

export default function Pricing() {
  const [selectedEvent, setSelectedEvent] = useState('mariage')
  
  const packages: { [key: string]: Package[] } = {
    mariage: [
      {
        name: "Économique",
        price: "800€",
        description: "Parfait pour les petits mariages intimes",
        features: [
          "Décoration de table (jusqu'à 4 tables)",
          "Bouquet de mariée",
          "Boutonnière marié",
          "Arc floral simple",
          "Consultation personnalisée"
        ],
        icon: "💐",
        color: "from-green-400 to-green-600"
      },
      {
        name: "Standard",
        price: "1500€",
        description: "Le choix parfait pour votre jour de rêve",
        features: [
          "Décoration complète (jusqu'à 8 tables)",
          "Bouquet de mariée premium",
          "Boutonnières pour témoins",
          "Arc floral décoré",
          "Centres de table raffinés"
        ],
        popular: true,
        icon: "🌹",
        color: "from-rose-red to-pink-500"
      },
      {
        name: "Premium",
        price: "2500€",
        description: "Luxe et élégance pour un mariage d'exception",
        features: [
          "Décoration complète (jusqu'à 15 tables)",
          "Bouquet de mariée sur mesure",
          "Boutonnières pour toute la famille",
          "Arc floral spectaculaire",
          "Centres de table luxueux"
        ],
        icon: "👑",
        color: "from-yellow-400 to-orange-500"
      }
    ],
    anniversaire: [
      {
        name: "Fête Simple",
        price: "300€",
        description: "Pour célébrer en petit comité",
        features: [
          "Décoration de table",
          "Ballons thématiques",
          "Guirlandes décoratives",
          "Cake topper personnalisé",
          "Support personnalisé"
        ],
        icon: "🎂",
        color: "from-blue-400 to-blue-600"
      },
      {
        name: "Fête Complète",
        price: "600€",
        description: "Une célébration mémorable",
        features: [
          "Décoration complète",
          "Ballons et guirlandes",
          "Photobooth décoré",
          "Candy bar thématique",
          "Décoration d'entrée"
        ],
        popular: true,
        icon: "🎉",
        color: "from-purple-400 to-pink-500"
      },
      {
        name: "Fête Premium",
        price: "1000€",
        description: "Une fête d'exception",
        features: [
          "Décoration sur mesure",
          "Thème personnalisé",
          "Photobooth professionnel",
          "Candy bar luxueux",
          "Coordination événement"
        ],
        icon: "⭐",
        color: "from-yellow-400 to-orange-500"
      }
    ],
    babyshower: [
      {
        name: "Douceur",
        price: "400€",
        description: "Accueil tendre pour bébé",
        features: [
          "Décoration pastel",
          "Ballons bébé",
          "Guirlandes douces",
          "Candy bar simple",
          "Support personnalisé"
        ],
        icon: "👶",
        color: "from-pink-300 to-pink-500"
      },
      {
        name: "Féerique",
        price: "700€",
        description: "Un baby shower magique",
        features: [
          "Décoration thématique",
          "Ballons décoratifs",
          "Candy bar décoré",
          "Espace photo adorable",
          "Décoration complète"
        ],
        popular: true,
        icon: "🧸",
        color: "from-purple-300 to-pink-400"
      },
      {
        name: "Rêve",
        price: "1200€",
        description: "Le baby shower de vos rêves",
        features: [
          "Décoration sur mesure",
          "Thème personnalisé",
          "Candy bar luxueux",
          "Espace photo professionnel",
          "Coordination événement"
        ],
        icon: "✨",
        color: "from-yellow-300 to-pink-400"
      }
    ]
  }

  const eventTypes = [
    { key: 'mariage', label: 'Mariages', icon: '💒' },
    { key: 'anniversaire', label: 'Anniversaires', icon: '🎂' },
    { key: 'babyshower', label: 'Baby Shower', icon: '👶' }
  ]

  return (
    <section id="tarifs" className="py-20 bg-gradient-to-br from-soft-pink to-blue-50 relative overflow-hidden">
      <div className="pricing-decoration"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title text-5xl font-bold mb-4">
            💰 Nos Tarifs 💰
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-8">
            Des packages adaptés à tous les budgets et tous les événements
          </p>
          
          {/* Sélecteur d'événement */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {eventTypes.map((event) => (
              <button
                key={event.key}
                onClick={() => setSelectedEvent(event.key)}
                className={`event-selector px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedEvent === event.key 
                    ? 'bg-rose-red text-white scale-110' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {event.icon} {event.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages[selectedEvent].map((pkg, index) => (
            <div 
              key={index}
              className={`pricing-card relative bg-white rounded-2xl p-8 shadow-xl transition-all duration-300 hover:scale-105 flex flex-col ${
                pkg.popular ? 'ring-4 ring-rose-red scale-105' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-rose-red text-white px-6 py-2 rounded-full font-bold text-sm">
                    🌟 Plus Populaire
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{pkg.icon}</div>
                <h3 className="text-2xl font-bold text-navy-blue mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-rose-red mb-2">{pkg.price}</div>
                <p className="text-gray-600">{pkg.description}</p>
              </div>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {pkg.features.slice(0, 5).map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <span className="mr-3 text-green-500">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 hover:scale-105 bg-gradient-to-r ${pkg.color} mt-auto`}
              >
                Choisir ce package
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-navy-blue mb-4">💡 Besoin d'un devis personnalisé ?</h3>
            <p className="text-gray-600 mb-6">
              Chaque événement est unique ! Contactez-nous pour un devis sur mesure adapté à vos besoins spécifiques.
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="cta-button text-lg px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-110"
            >
              Demander un devis personnalisé 🎨
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
