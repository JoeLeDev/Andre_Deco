'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    date: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Ici vous pourriez ajouter la logique d'envoi du formulaire
    alert('Merci pour votre demande ! Nous vous contacterons bientôt. 🌸')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-20 bg-gradient-contact relative overflow-hidden">
      <div className="floral-border-top"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title text-5xl font-bold mb-4 text-white">
            💐 Contactez-nous 💐
          </h2>
          <p className="text-xl text-white opacity-90">
            Parlons de votre événement de rêve
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Formulaire */}
          <div className="contact-form-container">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-navy-blue font-semibold mb-2">Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input w-full px-4 py-3 rounded-lg border-2 border-rose-red focus:border-navy-blue focus:outline-none transition-colors"
                  required
                />
              </div>
              
              <div>
                <label className="block text-navy-blue font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input w-full px-4 py-3 rounded-lg border-2 border-rose-red focus:border-navy-blue focus:outline-none transition-colors"
                  required
                />
              </div>
              
              <div>
                <label className="block text-navy-blue font-semibold mb-2">Téléphone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input w-full px-4 py-3 rounded-lg border-2 border-rose-red focus:border-navy-blue focus:outline-none transition-colors"
                  required
                />
              </div>
              
              <div>
                <label className="block text-navy-blue font-semibold mb-2">Type d'événement</label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="form-input w-full px-4 py-3 rounded-lg border-2 border-rose-red focus:border-navy-blue focus:outline-none transition-colors"
                  required
                >
                  <option value="">Sélectionnez...</option>
                  <option value="mariage">Mariage</option>
                  <option value="anniversaire">Anniversaire</option>
                  <option value="babyshower">Baby Shower</option>
                  <option value="corporatif">Événement Corporatif</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              
              <div>
                <label className="block text-navy-blue font-semibold mb-2">Date souhaitée</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="form-input w-full px-4 py-3 rounded-lg border-2 border-rose-red focus:border-navy-blue focus:outline-none transition-colors"
                  required
                />
              </div>
              
              <div>
                <label className="block text-navy-blue font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="form-input w-full px-4 py-3 rounded-lg border-2 border-rose-red focus:border-navy-blue focus:outline-none transition-colors"
                  placeholder="Parlez-nous de votre événement..."
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="submit-button w-full py-4 rounded-lg font-bold text-lg text-white transition-all duration-300 hover:scale-105"
              >
                Envoyer la demande 🎉
              </button>
            </form>
          </div>
          
          {/* Informations */}
          <div className="contact-info space-y-8">
            <div className="info-card p-8 rounded-2xl backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-4">📍 Notre Adresse</h3>
              <p className="text-white opacity-90">
                123 Rue des Fleurs<br />
                75001 Paris, France
              </p>
            </div>
            
            <div className="info-card p-8 rounded-2xl backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-4">📞 Téléphone</h3>
              <p className="text-white opacity-90">
                +33 1 23 45 67 89
              </p>
            </div>
            
            <div className="info-card p-8 rounded-2xl backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-4">✉️ Email</h3>
              <p className="text-white opacity-90">
                contact@decoration-andre.fr
              </p>
            </div>
            
            <div className="info-card p-8 rounded-2xl backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-4">⏰ Horaires</h3>
              <p className="text-white opacity-90">
                Lundi - Vendredi: 9h - 18h<br />
                Samedi: 10h - 16h<br />
                Dimanche: Sur rendez-vous
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-white border-opacity-20 text-center text-white">
        <p className="text-lg">
          © 2025 Décoration André - Tous droits réservés 🌸
        </p>
        <p className="mt-2 opacity-75">
          Créé avec passion pour embellir vos moments précieux
        </p>
      </footer>
    </section>
  )
}

