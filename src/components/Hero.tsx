import { Button } from "@/components/ui/button";
import { Phone, TreeDeciduous, Shield } from "lucide-react";
import emondageImage from "@/assets/service-emondage.jpg";

export const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <section className="relative min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={emondageImage} 
          alt="Service d'élagage et émondage professionnel à Nicolet" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
      </div>
      
      <div className="container relative z-10 py-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-accent/30">
            <TreeDeciduous className="h-5 w-5 text-accent animate-pulse" />
            <span className="text-sm font-semibold text-primary-foreground">Experts en arbres - Soumission gratuite</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary-foreground leading-tight">
            Élagage et Émondage Professionnel à Nicolet
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/95 leading-relaxed">
            Spécialistes en élagage, émondage et entretien d'arbres. 
            Service sécuritaire par une équipe certifiée pour tous vos besoins arboricoles.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button size="lg" variant="secondary" onClick={scrollToContact} className="text-lg px-8 shadow-lg hover:shadow-xl transition-shadow">
              Demander une soumission
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
              <a href="tel:819-313-8919">
                <Phone className="mr-2 h-5 w-5" />
                819-313-8919
              </a>
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-6 text-primary-foreground/90">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium">Équipe certifiée</span>
            </div>
            <div className="flex items-center gap-2">
              <TreeDeciduous className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium">Service sécuritaire</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
