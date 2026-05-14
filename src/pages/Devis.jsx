import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaPhoneAlt, FaShieldAlt, FaMapMarkerAlt } from 'react-icons/fa';

export default function Devis() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setLoading(false);
      setStatus('success');
      form.current.reset();
    }, (error) => {
      setLoading(false);
      setStatus('error');
      console.error(error.text);
    });
  };

  return (
    <div className="min-h-screen bg-brand-gray py-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark mb-4 uppercase tracking-tight">
            Demande de <span className="text-brand-orange">Devis</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Besoin d'un nettoyage, d'une réparation ou d'un entretien ? Remplissez ce formulaire et recevez votre estimation gratuite.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Infos de contact & Assurance */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-brand-orange">
              <FaShieldAlt className="text-brand-orange text-3xl mb-4" />
              <h3 className="font-bold text-brand-dark text-xl mb-2">Artisan Qualifié</h3>
              <p className="text-gray-600 text-sm italic underline decoration-orange-200">Garantie décennale sur tous nos chantiers.</p>
            </div>

            <div className="bg-brand-dark text-white p-8 rounded-2xl shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <FaPhoneAlt className="text-brand-orange text-2xl animate-pulse" />
              </div>
              <h3 className="font-bold text-xl mb-2">Appel Direct</h3>
              <p className="text-blue-100 text-sm mb-6">Réponse immédiate pour les urgences fuites.</p>
              <a href="tel:0776553370" className="text-2xl font-black text-brand-orange hover:text-white transition-colors">
                07 76 55 33 70
              </a>
            </div>
          </div>

          {/* Formulaire connecté au template EmailJS */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-gray-100"
          >
            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* NOM correspond à {{user_name}} */}
                <div>
                  <label className="block text-xs font-black uppercase text-brand-dark mb-1 ml-1">Nom *</label>
                  <input type="text" name="user_name" required placeholder="Dupont" 
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-orange outline-none transition-all" />
                </div>
                {/* PRENOM correspond à {{user_firstname}} */}
                <div>
                  <label className="block text-xs font-black uppercase text-brand-dark mb-1 ml-1">Prénom *</label>
                  <input type="text" name="user_firstname" required placeholder="Jean" 
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-orange outline-none transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* TEL correspond à {{user_phone}} */}
                <div>
                  <label className="block text-xs font-black uppercase text-brand-dark mb-1 ml-1">Téléphone *</label>
                  <input type="tel" name="user_phone" required placeholder="06 12 34 56 78" 
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-orange outline-none transition-all" />
                </div>
                {/* EMAIL correspond à {{user_email}} */}
                <div>
                  <label className="block text-xs font-black uppercase text-brand-dark mb-1 ml-1">Email *</label>
                  <input type="email" name="user_email" required placeholder="jean.dupont@mail.com" 
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-orange outline-none transition-all" />
                </div>
              </div>

              {/* ADRESSE correspond à {{user_address}} */}
              <div>
                <label className="block text-xs font-black uppercase text-brand-dark mb-1 ml-1 flex items-center gap-1">
                  <FaMapMarkerAlt className="text-brand-orange" /> Adresse des travaux (Gironde) *
                </label>
                <input type="text" name="user_address" required placeholder="12 rue de la Paix, 33000 Bordeaux" 
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-orange outline-none transition-all" />
              </div>

              {/* MESSAGE correspond à {{message}} */}
              <div>
                <label className="block text-xs font-black uppercase text-brand-dark mb-1 ml-1">Détails de votre demande *</label>
                <textarea name="message" required rows="4" placeholder="Ex: Nettoyage de 100m2 de toiture + traitement hydrofuge..." 
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-brand-orange outline-none transition-all"></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-brand-dark hover:bg-brand-orange text-white font-black py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-3 disabled:opacity-50 group"
              >
                {loading ? (
                  <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
                ) : (
                  <>Envoyer ma demande <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                )}
              </button>

              {/* Notifications */}
              {status === 'success' && (
                <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="p-4 bg-green-50 text-green-700 rounded-xl font-bold text-center border-2 border-green-200">
                  ✅ Votre demande a bien été envoyée à DS Multiservices !
                </motion.div>
              )}
              {status === 'error' && (
                <div className="p-4 bg-red-50 text-red-700 rounded-xl font-bold text-center border-2 border-red-200">
                  ❌ Erreur d'envoi. Veuillez nous contacter au 07 76 55 33 70.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}