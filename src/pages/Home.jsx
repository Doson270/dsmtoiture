import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaCheckCircle, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative bg-brand-gray py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Texte de gauche */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full shadow-sm mb-6 border border-gray-200">
                <span className="flex">
                  {[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-400 text-sm" />)}
                </span>
                <span className="text-sm font-bold text-brand-dark">Artisan de confiance en Gironde</span>
              </div>

              <h2 className="text-4xl lg:text-6xl font-extrabold text-brand-dark mb-6 leading-tight">
                Artisan Couvreur en Gironde : <span className="text-brand-orange">Nettoyage & Réparation</span> de Toiture
              </h2>

              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Prolongez la vie de votre toit avec DSMultiservices. Spécialiste du <strong>démoussage</strong>, 
                <strong>traitement hydrofuge</strong> et <strong>réparation de fuites</strong> à Bordeaux et dans toute la Gironde.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="tel:0776553370" className="bg-brand-orange hover:bg-brand-orangeHover text-white px-8 py-4 rounded-lg font-bold text-lg shadow-xl flex items-center justify-center gap-3 transition-all transform hover:scale-105">
                  <FaPhoneAlt /> Appeler le 07 76 55 33 70
                </a>
                <Link to="/devis" className="bg-white border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white px-8 py-4 rounded-lg font-bold text-lg transition-all">
                  Obtenir mon devis gratuit
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-medium text-gray-500">
                <span className="flex items-center gap-1"><FaCheckCircle className="text-green-500" /> Assurance Décennale</span>
                <span className="flex items-center gap-1"><FaCheckCircle className="text-green-500" /> Intervention 7j/7</span>
                <span className="flex items-center gap-1"><FaCheckCircle className="text-green-500" /> Devis sous 24h</span>
              </div>
            </motion.div>

            {/* Image de droite (Placeholder moderne) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=800" 
                  alt="Nettoyage de toiture en Gironde" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge flottant */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg z-20 hidden md:block">
                <p className="text-brand-dark font-bold text-xl leading-none">10+ ans</p>
                <p className="text-gray-500 text-xs">d'expérience locale</p>
              </div>
            </motion.div>

          </div>
        </div>
        {/* SECTION SERVICES */}
<section id="services" className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
        Nos Prestations en Toiture
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto">
        Des solutions professionnelles pour protéger votre habitat contre les intempéries et l'usure du temps en Gironde.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Carte Service - Répète ce bloc pour chaque service */}
      {[
        { title: "Nettoyage & Démoussage", desc: "Élimination des mousses, lichens et traces de pollution pour redonner l'éclat à vos tuiles." },
        { title: "Traitement Hydrofuge", desc: "Application d'un produit protecteur pour rendre vos tuiles imperméables et autonettoyantes." },
        { title: "Réparation de Fuites", desc: "Intervention d'urgence pour colmater les infiltrations et protéger votre charpente." },
        { title: "Remplacement de Tuiles", desc: "Changement de tuiles cassées ou poreuses pour assurer l'étanchéité totale." },
        { title: "Nettoyage Gouttières", desc: "Curage et vérification de l'évacuation des eaux pluviales pour éviter les débordements." },
        { title: "Entretien Annuel", desc: "Contrat d'entretien pour prévenir les gros travaux et prolonger la vie de votre toit." }
      ].map((service, index) => (
        <motion.div 
          key={index}
          whileHover={{ y: -10 }}
          className="p-8 bg-brand-gray rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
        >
          <div className="w-12 h-12 bg-brand-dark text-white rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-orange transition-colors">
            <FaCheckCircle size={24} />
          </div>
          <h3 className="text-xl font-bold text-brand-dark mb-3">{service.title}</h3>
          <p className="text-gray-600 leading-relaxed">
            {service.desc}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</section>
<section className="py-16 bg-brand-dark text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 className="text-3xl font-bold mb-8">Intervention Rapide dans toute la Gironde</h2>
    <p className="mb-10 text-blue-100">
      Votre artisan couvreur <strong>DSMultiservices</strong> se déplace gratuitement pour vos devis à :
    </p>
    <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
      {["Bordeaux", "Mérignac", "Pessac", "Talence", "Libourne", "Arcachon", "Langon", "Saint-André-de-Cubzac"].map(city => (
        <span key={city} className="bg-white/10 px-4 py-2 rounded-full border border-white/20 hover:bg-brand-orange transition-colors cursor-default">
          {city}
        </span>
      ))}
    </div>
  </div>
</section>
<section className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-brand-dark italic">Résultats réels</h2>
      <p className="text-gray-600 mt-2">Découvrez l'efficacité de nos traitements de toiture en Gironde.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="group relative overflow-hidden rounded-2xl shadow-lg">
        <img src="https://images.unsplash.com/photo-1628633054535-ed5a7055c119?auto=format&fit=crop&q=80&w=800" alt="Nettoyage avant après" className="w-full h-80 object-cover" />
        <div className="absolute bottom-0 left-0 right-0 bg-brand-dark/80 text-white p-4 flex justify-between">
          <span className="font-bold uppercase tracking-widest text-sm">Avant</span>
          <span className="font-bold uppercase tracking-widest text-sm">Après</span>
        </div>
        <div className="absolute inset-0 border-4 border-transparent group-hover:border-brand-orange transition-all duration-300 rounded-2xl"></div>
      </div>
      
      <div className="bg-brand-dark p-8 rounded-2xl flex flex-col justify-center text-white">
        <h3 className="text-2xl font-bold mb-4">Pourquoi nettoyer votre toit ?</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-2">✅ <span className="text-blue-100">Éviter que les tuiles ne deviennent poreuses.</span></li>
          <li className="flex items-start gap-2">✅ <span className="text-blue-100">Empêcher les infiltrations d'eau dévastatrices.</span></li>
          <li className="flex items-start gap-2">✅ <span className="text-blue-100">Valoriser votre patrimoine immobilier (esthétique).</span></li>
          <li className="flex items-start gap-2">✅ <span className="text-blue-100">Économiser le prix d'une réfection complète.</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section id="avis" className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
      <div>
        <h2 className="text-3xl font-bold text-brand-dark mb-6">Ce que disent nos clients en Gironde</h2>
        <div className="flex items-center gap-2 mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => <FaStar key={i} />)}
          </div>
          <span className="font-bold">4.9/5 sur Google</span>
        </div>
        <div className="space-y-4">
          <div className="bg-gray-100 p-3 rounded-lg border-l-4 border-brand-orange font-medium text-sm">Badge : Artisan de proximité 🏠</div>
          <div className="bg-gray-100 p-3 rounded-lg border-l-4 border-green-500 font-medium text-sm">Badge : Assurance Décennale ✅</div>
        </div>
      </div>

      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: "Jean-Pierre D.", city: "Bordeaux", text: "Intervention rapide pour une fuite. Travail soigné et artisan très pédagogue. Je recommande DSMultiservices." },
          { name: "Marine L.", city: "Libourne", text: "Ma toiture était pleine de mousse, elle est comme neuve après le traitement hydrofuge. Très professionnel." }
        ].map((avis, i) => (
          <div key={i} className="p-6 rounded-xl border border-gray-200 shadow-sm italic text-gray-700">
            <p className="mb-4">"{avis.text}"</p>
            <p className="font-bold text-brand-dark not-italic">— {avis.name} ({avis.city})</p>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
<section className="py-20 bg-brand-gray">
  <div className="max-w-3xl mx-auto px-4">
    <h2 className="text-3xl font-bold text-brand-dark mb-10 text-center">Foire aux questions</h2>
    <div className="space-y-6">
      {[
        { q: "Quel est le prix d’un nettoyage de toiture en Gironde ?", a: "Le prix dépend de la surface et de l'état du toit. Nous proposons systématiquement un devis gratuit sur place pour une estimation précise." },
        { q: "À quelle fréquence faut-il démousser sa toiture ?", a: "Il est conseillé de faire un entretien tous les 2 à 5 ans selon l'exposition de votre maison (ombre, arbres proches)." },
        { q: "Le traitement hydrofuge est-il obligatoire ?", a: "Non, mais il est fortement recommandé après un nettoyage pour refermer les pores de la tuile et empêcher le retour rapide de la mousse." }
      ].map((item, i) => (
        <details key={i} className="group bg-white p-6 rounded-xl shadow-sm cursor-pointer">
          <summary className="font-bold text-brand-dark list-none flex justify-between items-center">
            {item.q}
            <span className="text-brand-orange group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <p className="mt-4 text-gray-600 leading-relaxed">{item.a}</p>
        </details>
      ))}
    </div>
  </div>
</section>
      </section>
      
      {/* Reste des sections à venir... */}
      {/* Bouton d'appel flottant - Visible uniquement sur Mobile */}
        <div className="md:hidden fixed bottom-6 right-6 z-[60]">
        <a 
            href="tel:0776553370" 
            className="bg-brand-orange text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
            <FaPhoneAlt size={24} />
        </a>
        </div>
        <footer className="bg-brand-dark text-white pt-16 pb-8">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10 pb-12">
    <div>
      <h3 className="text-2xl font-bold mb-4 text-brand-orange">DSMultiservices</h3>
      <p className="text-blue-100">Votre artisan de confiance spécialisé dans l'entretien et la rénovation de toiture en Gironde (33).</p>
    </div>
    <div>
      <h4 className="font-bold mb-4 underline decoration-brand-orange underline-offset-8">Contact rapide</h4>
      <p className="mb-2">📞 07 76 55 33 70</p>
      <p className="mb-2">📧 dosonsarrailh270@gmail.com</p>
      <p>📍 Intervention Gironde : Bordeaux, Libourne, Arcachon...</p>
    </div>
    <div>
      <h4 className="font-bold mb-4 underline decoration-brand-orange underline-offset-8">Horaires</h4>
      <p className="mb-2">Lundi - Samedi : 08h00 - 19h00</p>
      <p className="text-brand-orange font-bold text-sm italic underline underline-offset-4 decoration-orange-300 transition-all hover:text-orange-300">Urgence fuite 7j/7</p>
    </div>
  </div>
  <div className="text-center pt-8 text-sm text-blue-200">
    &copy; {new Date().getFullYear()} DSMultiservices - Tous droits réservés.
  </div>
</footer>
    </div>
  );
}