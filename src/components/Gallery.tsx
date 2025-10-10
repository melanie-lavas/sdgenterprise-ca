import { Card } from "@/components/ui/card";
import tondeusesResidentiel from "@/assets/tondeuses-residentiel.jpg";
import tondeusesPont from "@/assets/tondeuses-pont.jpg";
import ratissageFeuilles from "@/assets/ratissage-feuilles.png";
import sdgBranding from "@/assets/sdg-services-branding.png";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.webp";
import serviceGazon from "@/assets/service-gazon.jpg";
import serviceDeneigement from "@/assets/service-deneigement.jpg";
import serviceEmondage from "@/assets/service-emondage.jpg";
import serviceHaies from "@/assets/service-haies.jpg";

const images = [
  { src: tondeusesResidentiel, alt: "Service de tonte résidentiel professionnel" },
  { src: tondeusesPont, alt: "Équipement de tonte sur pont" },
  { src: ratissageFeuilles, alt: "Service de ratissage de feuilles" },
  { src: sdgBranding, alt: "SDG Services - Image de marque" },
  { src: gallery1, alt: "Travaux d'entretien extérieur" },
  { src: gallery2, alt: "Services professionnels SDG" },
  { src: serviceGazon, alt: "Entretien de pelouse professionnel" },
  { src: serviceDeneigement, alt: "Service de déneigement" },
  { src: serviceEmondage, alt: "Service d'émondage et élagage" },
  { src: serviceHaies, alt: "Taille de haies professionnelle" },
];

export const Gallery = () => {
  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Notre Galerie</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez nos réalisations et notre équipement professionnel
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <Card 
              key={index} 
              className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
