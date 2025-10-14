'use client'

interface Testimonial {
  name: string
  event: string
  rating: number
  text: string
  image: string
  date: string
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: "Marie & Pierre",
      event: "Mariage",
      rating: 5,
      text: "André a transformé notre mariage en un conte de fées ! Chaque détail était parfait, de l'arc de fleurs à la décoration de table. Nos invités n'ont cessé de nous complimenter !",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      date: "Septembre 2024"
    },
    {
      name: "Sophie",
      event: "Anniversaire 30 ans",
      rating: 5,
      text: "Une décoration absolument magnifique pour mon anniversaire ! André a su créer une ambiance unique qui correspondait parfaitement à ma personnalité. Je recommande vivement !",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      date: "Août 2024"
    },
    {
      name: "Julie & Marc",
      event: "Baby Shower",
      rating: 5,
      text: "La décoration de notre baby shower était tout simplement magique ! Les couleurs pastel, les détails floraux... André a su créer une atmosphère douce et féerique pour accueillir notre petit bout.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      date: "Juillet 2024"
    },
    {
      name: "Entreprise TechCorp",
      event: "Lancement produit",
      rating: 5,
      text: "Décoration professionnelle impeccable pour notre événement corporate. André a su allier élégance et modernité, créant une ambiance parfaite pour nos 200 invités.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      date: "Juin 2024"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-soft-pink to-cream relative overflow-hidden">
      <div className="floating-hearts"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title text-5xl font-bold mb-4">
            💕 Témoignages Clients 💕
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Découvrez ce que nos clients disent de nos créations
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="testimonial-card bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-rose-red"
            >
              <div className="flex items-center mb-4">
                <img 
                  src={testimonial.image} 
                  alt={`Photo de ${testimonial.name}, client satisfait de Décoration André`}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-navy-blue">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.event}</p>
                </div>
              </div>
              
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">⭐</span>
                ))}
              </div>
              
              <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
              
              <div className="text-sm text-gray-500 text-right">
                {testimonial.date}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="stats-container bg-white rounded-2xl p-8 shadow-xl inline-block">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="stat-item">
                <div className="text-4xl font-bold text-rose-red mb-2">500+</div>
                <div className="text-gray-600">Événements réalisés</div>
              </div>
              <div className="stat-item">
                <div className="text-4xl font-bold text-navy-blue mb-2">98%</div>
                <div className="text-gray-600">Clients satisfaits</div>
              </div>
              <div className="stat-item">
                <div className="text-4xl font-bold text-rose-red mb-2">15</div>
                <div className="text-gray-600">Années d'expérience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
