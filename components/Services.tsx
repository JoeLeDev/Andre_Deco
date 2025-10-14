'use client'

interface Service {
  title: string
  icon: string
  description: string
  features: string[]
  image: string
}

export default function Services() {
  const services: Service[] = [
    {
      title: 'Mariages',
      icon: '💒',
      description: 'Transformez votre jour de rêve en réalité avec une décoration florale élégante',
      features: [
        'Arches florales personnalisées',
        'Centres de table raffinés',
        'Décoration de salle complète',
        'Mise en lumière romantique'
      ],
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80'
    },
    {
      title: 'Anniversaires',
      icon: '🎂',
      description: 'Célébrez chaque année avec style et des décorations qui émerveillent',
      features: [
        'Thèmes personnalisés',
        'Ballons et guirlandes',
        'Tables décorées',
        'Photobooth sur mesure'
      ],
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80'
    },
    {
      title: 'Événements Corporatifs',
      icon: '🏢',
      description: 'Des décorations professionnelles qui impressionnent vos invités',
      features: [
        'Branding événementiel',
        'Décoration élégante',
        'Installations sur mesure',
        'Ambiance professionnelle'
      ],
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80'
    },
    {
      title: 'Baby Shower',
      icon: '👶',
      description: 'Accueillez bébé avec douceur et une décoration féerique',
      features: [
        'Couleurs pastel',
        'Décors thématiques',
        'Candy bar décoré',
        'Espace photo adorable'
      ],
      image: 'https://images.unsplash.com/photo-1594300907312-c6603f83b2c6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=693'
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-services relative overflow-hidden">
      <div className="floral-pattern-left"></div>
      <div className="floral-pattern-right"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-title text-5xl font-bold mb-4">
            🌸 Nos Services 🌸
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Des décorations uniques pour chaque type d'événement
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="service-card group relative overflow-hidden rounded-2xl shadow-xl transition-all duration-500 hover:scale-105"
            >
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={`Décoration ${service.title.toLowerCase()} par Décoration André`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-overlay"></div>
              </div>
              
              <div className="relative z-10 p-8 text-white h-full flex flex-col">
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="text-3xl font-bold mb-3">{service.title}</h3>
                <p className="text-lg mb-6 opacity-90">{service.description}</p>
                
                <ul className="space-y-2 mt-auto">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className="mr-2">✨</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

