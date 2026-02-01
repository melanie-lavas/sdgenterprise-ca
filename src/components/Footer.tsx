import logo from "@/assets/logo_final_corriger.png";
import { Facebook, Download } from "lucide-react";
import { QRCodeSVG } from 'qrcode.react';
import { Button } from "@/components/ui/button";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const siteUrl = "https://sdgenterprise.ca";

  const downloadQR = () => {
    const svg = document.getElementById('footer-qr-code');
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = 400;
      canvas.height = 400;
      ctx?.drawImage(img, 0, 0, 400, 400);
      
      const link = document.createElement('a');
      link.download = 'sdg-entreprise-qrcode.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="SDG Entreprise" className="h-12 w-12" />
              <div>
                <h3 className="font-bold text-lg">SDG ENTREPRISE</h3>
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
              <p className="opacity-80">Nicolet, QC, Canada</p>
              <p className="opacity-80">sdggazoninc@gmail.com</p>
              <p className="opacity-80">819-313-8919</p>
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

          <div>
            <h4 className="font-semibold mb-4">Scannez pour nous visiter</h4>
            <div className="bg-white p-3 rounded-lg w-fit">
              <QRCodeSVG 
                id="footer-qr-code"
                value={siteUrl} 
                size={120}
                level="H"
                includeMargin={false}
              />
            </div>
            <p className="text-xs opacity-60 mt-2">{siteUrl}</p>
            <Button 
              onClick={downloadQR} 
              variant="outline" 
              size="sm" 
              className="mt-3 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10"
            >
              <Download className="h-4 w-4 mr-2" />
              Télécharger
            </Button>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
          © {currentYear} SDG Entreprise. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};