import logo from "@/assets/logo_final_corriger.png";
import { Mail, Facebook } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Services 3M" className="h-12 w-12" />
              <div>
                <h3 className="font-bold text-lg">SERVICES 3M</h3>
                <p className="text-xs opacity-80">Services d'entretien extérieur</p>
              </div>
            </div>
            <p className="text-sm opacity-80">
              Votre partenaire de confiance pour tous vos besoins d'entretien extérieur.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Nos Services</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Tonte de gazon</li>
              <li>Déneigement</li>
              <li>Taille de haies</li>
              <li>Émondage & Élagage</li>
              <li>Nettoyage de gouttières</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href="mailto:info.services3m@gmail.com" className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                <Mail className="h-4 w-4" />
                info.services3m@gmail.com
              </a>
              <p className="opacity-80">Nicolet, QC, Canada</p>
              <div className="pt-3">
                <h5 className="font-semibold mb-2">Suivez-nous</h5>
                <div className="flex gap-3">
                  <a href="https://www.facebook.com/profile.php?id=61580286795657" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity">
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
          <p>© {currentYear} Services 3M - Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};
