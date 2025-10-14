'use client'

export default function About() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="floral-decoration"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image et contenu */}
          <div className="relative">
            <div className="about-image-container relative">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=700&fit=crop&crop=face" 
                alt="André, décorateur d'événements professionnel avec 15 ans d'expérience en décoration florale"
                className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-rose-red text-white p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm">Années d'expérience</div>
              </div>
            </div>
          </div>
          
          {/* Contenu textuel */}
          <div className="space-y-6">
            <div>
              <h2 className="section-title text-5xl font-bold mb-4">
                🌸 À Propos d'André 🌸
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                Passionné par l'art floral et la décoration d'événements depuis plus de 15 ans
              </p>
            </div>
            
            <div className="space-y-4 text-gray-700">
              <p>
                Mon nom est André, et depuis plus de 15 ans, je transforme vos événements en moments inoubliables. 
                Ma passion pour la décoration florale et l'attention aux détails m'ont permis de créer des 
                ambiances uniques pour plus de 500 événements.
              </p>
              
              <p>
                Spécialisé dans les mariages, anniversaires, baby showers et événements corporatifs, 
                je mets mon expertise au service de vos rêves. Chaque projet est unique et mérite 
                une approche personnalisée.
              </p>
              
              <p>
                Mon équipe et moi-même nous engageons à créer des décors qui reflètent votre personnalité 
                et vos valeurs, en utilisant les plus beaux matériaux et les techniques les plus raffinées.
              </p>
            </div>
            
            {/* Valeurs et expertise */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="value-card p-6 bg-gradient-to-br from-soft-pink to-cream rounded-xl">
                <div className="text-3xl mb-3">🎨</div>
                <h3 className="font-bold text-navy-blue mb-2">Créativité</h3>
                <p className="text-sm text-gray-600">Chaque décoration est une œuvre d'art unique</p>
              </div>
              
              <div className="value-card p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                <div className="text-3xl mb-3">⭐</div>
                <h3 className="font-bold text-navy-blue mb-2">Excellence</h3>
                <p className="text-sm text-gray-600">Qualité irréprochable dans chaque détail</p>
              </div>
              
              <div className="value-card p-6 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl">
                <div className="text-3xl mb-3">🤝</div>
                <h3 className="font-bold text-navy-blue mb-2">Service</h3>
                <p className="text-sm text-gray-600">Accompagnement personnalisé du début à la fin</p>
              </div>
              
              <div className="value-card p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl">
                <div className="text-3xl mb-3">💐</div>
                <h3 className="font-bold text-navy-blue mb-2">Passion</h3>
                <p className="text-sm text-gray-600">Amour du métier transmis dans chaque création</p>
              </div>
            </div>
            
            {/* Certifications */}
            <div className="mt-8 p-6 bg-gradient-to-r from-navy-blue to-rose-red rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4">🏆 Certifications & Reconnaissance</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center">
                  <span className="mr-3">🥇</span>
                  <span>Meilleur Décorateur 2023 - Paris Events</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-3">📜</span>
                  <span>Certification Art Floral International</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-3">⭐</span>
                  <span>5 étoiles - Avis Google</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-3">🌍</span>
                  <span>Membre de l'Association Française des Décorateurs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
