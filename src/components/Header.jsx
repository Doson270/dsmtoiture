import { Link } from 'react-router-dom';
import { FaPhoneAlt } from 'react-icons/fa';

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50 w-full">
      {/* Bandeau d'urgence - Texte très court sur mobile */}
      <div className="bg-brand-dark text-white text-center py-2 text-[10px] sm:text-sm font-medium px-2">
        🚨 <span className="xs:hidden">Intervention 7j/7 - Devis Gratuit</span>
        <span className="hidden xs:inline">Intervention rapide en Gironde 7j/7 - Devis Gratuit</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3">
            {/* Le Picto "DS" : Toujours visible */}
            <div className="w-10 h-10 bg-brand-dark rounded-lg flex-shrink-0 flex items-center justify-center text-white font-bold text-xl shadow-lg border-b-2 border-brand-orange">
              DS
            </div>
            
            {/* Le Texte : Caché sur mobile, visible à partir de "md" (768px) */}
            <div className="hidden md:block">
              <h1 className="font-bold text-xl lg:text-2xl text-brand-dark leading-none uppercase tracking-tight">
                DSMultiservices
              </h1>
              <span className="text-xs text-brand-orange font-bold">
                Artisan Couvreur Gironde
              </span>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex gap-6 font-semibold text-gray-600">
              <Link to="/" className="hover:text-brand-orange transition-colors">Accueil</Link>
              <a href="/#services" className="hover:text-brand-orange transition-colors">Services</a>
              <a href="/#avis" className="hover:text-brand-orange transition-colors">Avis</a>
            </nav>
          </div>

          {/* Actions : Appel & Devis */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Téléphone : Texte caché sur petit mobile, icône toujours là */}
            <a href="tel:0776553370" className="flex items-center gap-2 text-brand-dark font-bold text-sm sm:text-lg hover:text-brand-orange transition-colors bg-gray-50 p-2 rounded-lg sm:bg-transparent">
              <FaPhoneAlt className="text-brand-orange animate-pulse" />
              <span className="hidden xs:block">07 76 55 33 70</span>
            </a>
            
            {/* Bouton Devis : Toujours visible mais compact sur mobile */}
            <Link to="/devis" className="bg-brand-orange hover:bg-brand-orangeHover text-white px-3 py-2 sm:px-6 sm:py-2.5 rounded-md font-bold text-xs sm:text-base shadow-lg transition-all whitespace-nowrap">
              Devis Gratuit
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}