'use client'

export default function CTAButtons() {
  const buttons = [
    {
      title: "Voir nos réalisations",
      description: "Découvrez nos plus belles créations",
      icon: "🖼️",
      action: () => document.getElementById('galerie')?.scrollIntoView({ behavior: 'smooth' }),
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Télécharger le catalogue",
      description: "Consultez nos créations en détail",
      icon: "📋",
      action: () => alert("Catalogue bientôt disponible ! 🌸"),
      color: "from-green-500 to-green-600"
    },
    {
      title: "Réserver une consultation",
      description: "Rencontrez André pour votre projet",
      icon: "💬",
      action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }),
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Voir nos tarifs",
      description: "Découvrez nos packages",
      icon: "💰",
      action: () => document.getElementById('tarifs')?.scrollIntoView({ behavior: 'smooth' }),
      color: "from-orange-500 to-orange-600"
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-soft-pink to-blue-50 relative overflow-hidden">
      <div className="cta-decoration"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-navy-blue mb-4">
            🎯 Prêt à créer votre événement de rêve ?
          </h2>
          <p className="text-xl text-gray-700">
            Choisissez l'action qui vous correspond le mieux
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {buttons.map((button, index) => (
            <button
              key={index}
              onClick={button.action}
              className={`cta-button-card group relative overflow-hidden rounded-2xl p-6 text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-gradient-to-br ${button.color}`}
            >
              <div className="relative z-10">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {button.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-200 transition-colors">
                  {button.title}
                </h3>
                <p className="text-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  {button.description}
                </p>
              </div>
              
              {/* Effet de brillance au survol */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 group-hover:animate-shine"></div>
            </button>
          ))}
        </div>
        
        {/* Zone de couverture */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-xl">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-navy-blue mb-4">🗺️ Notre Zone de Couverture</h3>
            <p className="text-gray-600 mb-6">
              Nous nous déplaçons dans toute l'Île-de-France et dans un rayon de 100km autour de Paris
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Paris</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Seine-et-Marne</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Yvelines</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Essonne</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Val-de-Marne</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Seine-Saint-Denis</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Val-d'Oise</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Hauts-de-Seine</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
