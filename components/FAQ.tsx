'use client'

import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
  category: string
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('general')
  
  const faqItems: FAQItem[] = [
    {
      question: "Combien de temps à l'avance dois-je réserver ?",
      answer: "Nous recommandons de réserver au moins 2-3 mois à l'avance pour les mariages, et 1-2 mois pour les autres événements. Pour les mariages en haute saison (mai-septembre), nous conseillons de réserver 4-6 mois à l'avance.",
      category: "general"
    },
    {
      question: "Proposez-vous des devis personnalisés ?",
      answer: "Absolument ! Chaque événement est unique. Nous proposons des devis sur mesure adaptés à votre budget et à vos souhaits. Contactez-nous pour une consultation gratuite.",
      category: "general"
    },
    {
      question: "Que se passe-t-il en cas d'annulation ?",
      answer: "Notre politique d'annulation est flexible : - Plus de 30 jours avant : remboursement intégral - 15-30 jours avant : 50% de remboursement - Moins de 15 jours : 25% de remboursement. En cas de force majeure, nous trouvons toujours une solution équitable.",
      category: "general"
    },
    {
      question: "Travaillez-vous en dehors de Paris ?",
      answer: "Oui ! Nous couvrons toute l'Île-de-France et nous déplaçons dans un rayon de 100km autour de Paris. Pour les événements plus éloignés, des frais de déplacement peuvent s'appliquer.",
      category: "logistique"
    },
    {
      question: "Fournissez-vous les fleurs et décorations ?",
      answer: "Oui, nous fournissons tout le matériel nécessaire : fleurs fraîches, vases, bougies, tissus, guirlandes, ballons... Nous nous occupons de l'achat, du transport et de l'installation.",
      category: "logistique"
    },
    {
      question: "Puis-je voir des exemples de vos réalisations ?",
      answer: "Bien sûr ! Consultez notre galerie en ligne ou demandez-nous des photos spécifiques selon le type d'événement. Nous pouvons également organiser une visite de nos locaux pour voir nos créations.",
      category: "logistique"
    },
    {
      question: "Quels sont vos délais de livraison ?",
      answer: "Nous livrons et installons généralement la veille de l'événement ou le matin même. Pour les mariages, nous préférons installer la veille pour avoir le temps de tout peaufiner. Nous restons disponibles le jour J pour les derniers ajustements.",
      category: "logistique"
    },
    {
      question: "Proposez-vous des services de coordination ?",
      answer: "Oui ! Nos packages Premium incluent une coordination complète le jour J. Nous nous occupons de la timeline, de la coordination avec les autres prestataires, et nous restons disponibles tout au long de l'événement.",
      category: "services"
    },
    {
      question: "Puis-je modifier ma commande après validation ?",
      answer: "Bien sûr ! Nous acceptons les modifications jusqu'à 15 jours avant l'événement. Des frais supplémentaires peuvent s'appliquer selon les changements demandés.",
      category: "services"
    },
    {
      question: "Quels types de paiement acceptez-vous ?",
      answer: "Nous acceptons les virements bancaires, les chèques, et les paiements par carte bancaire. Un acompte de 30% est demandé à la réservation, le solde étant dû 15 jours avant l'événement.",
      category: "services"
    }
  ]
  
  const categories = [
    { key: 'general', label: 'Général', icon: '❓' },
    { key: 'logistique', label: 'Logistique', icon: '🚚' },
    { key: 'services', label: 'Services', icon: '🎨' }
  ]
  
  const filteredItems = faqItems.filter(item => item.category === selectedCategory)
  
  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="faq-decoration"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title text-5xl font-bold mb-4">
            ❓ Questions Fréquentes ❓
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Trouvez les réponses à vos questions les plus courantes
          </p>
        </div>
        
        {/* Filtres par catégorie */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key)}
              className={`faq-filter px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.key 
                  ? 'bg-rose-red text-white scale-110' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.icon} {category.label}
            </button>
          ))}
        </div>
        
        {/* Liste des FAQ */}
        <div className="space-y-4">
          {filteredItems.map((item, index) => (
            <div 
              key={index}
              className="faq-item bg-white rounded-xl shadow-lg border-2 border-transparent hover:border-rose-red transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 rounded-xl transition-colors"
              >
                <span className="text-lg font-semibold text-navy-blue pr-4">
                  {item.question}
                </span>
                <span className={`text-2xl transition-transform duration-300 ${
                  activeIndex === index ? 'rotate-45' : ''
                }`}>
                  {activeIndex === index ? '✕' : '+'}
                </span>
              </button>
              
              {activeIndex === index && (
                <div className="px-6 pb-6">
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-gray-700 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Contact pour plus de questions */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-navy-blue to-rose-red rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">💬 Vous avez d'autres questions ?</h3>
            <p className="text-lg mb-6 opacity-90">
              Notre équipe est là pour vous accompagner et répondre à toutes vos interrogations
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-navy-blue px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
            >
              Nous contacter 📞
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
