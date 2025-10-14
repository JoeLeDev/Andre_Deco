'use client'

import { useState } from 'react'

interface GalleryImage {
  url: string
  category: string
  title: string
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  
  const images: GalleryImage[] = [
    { url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80', category: 'Mariages', title: 'Mariage élégant' },
    { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80', category: 'Mariages', title: 'Cérémonie florale' },
    { url: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&q=80', category: 'Anniversaires', title: 'Fête colorée' },
    { url: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80', category: 'Anniversaires', title: 'Anniversaire festif' },
    { url: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&q=80', category: 'Baby Shower', title: 'Baby shower doux' },
    { url: 'https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=800&q=80', category: 'Corporatif', title: 'Événement professionnel' },
  ]
  
  const categories = ['Tous', 'Mariages', 'Anniversaires', 'Baby Shower', 'Corporatif']
  
  const filteredImages = selectedCategory === 'Tous' 
    ? images 
    : images.filter(img => img.category === selectedCategory)

  return (
    <section id="galerie" className="py-20 bg-white relative overflow-hidden">
      <div className="scatter-flowers"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title text-5xl font-bold mb-4">
            🌹 Notre Galerie 🌹
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Découvrez nos plus belles réalisations
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`filter-button px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category 
                    ? 'bg-rose-red text-white scale-110' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div 
              key={index}
              className="gallery-item group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 h-80"
            >
              <img 
                src={image.url} 
                alt={`${image.title} - Décoration d'événement par Décoration André`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-blue via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-2xl font-bold">{image.title}</h3>
                  <p className="text-white opacity-90">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

