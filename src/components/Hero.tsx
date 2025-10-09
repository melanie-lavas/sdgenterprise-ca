import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="container relative z-10 text-center space-y-8 py-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          SDG Entreprise
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
          Votre expert en entretien et soins extérieurs. Découvrez nos services professionnels pour tous vos besoins.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" variant="secondary" onClick={scrollToContact} className="text-lg px-8">
            Soumission Gratuite
          </Button>
          <a href="tel:8193138919">
            <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 hover:bg-white/20 border-white/30">
              <Phone className="mr-2 h-5 w-5" />
              819-313-8919
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
