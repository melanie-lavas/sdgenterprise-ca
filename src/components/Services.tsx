import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sprout, Snowflake, Scissors, TreePine, Home } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: TreePine,
    title: "SDG Élagage & Émondage",
    description: "Service professionnel d'élagage et d'émondage d'arbres pour la santé et l'esthétique de vos arbres.",
    features: ["Élagage d'arbres", "Émondage professionnel", "Taille de formation", "Entretien préventif"],
    link: "/services/emondage"
  },
  {
    icon: Scissors,
    title: "SDG Abattage",
    description: "Abattage d'arbres sécuritaire, défrichage rapide et déssouchage professionnel.",
    features: ["Abattage d'arbres", "Défrichage", "Déssouchage", "Évacuation débris"],
    link: "/services/abattage"
  },
  {
    icon: Sprout,
    title: "SDG Taille de Haies",
    description: "Service de taille de haies professionnel pour un entretien impeccable de vos espaces verts.",
    features: ["Taille professionnelle", "Finition soignée", "Nettoyage inclus"],
    link: "/services/taille-haies"
  },
  {
    icon: Sprout,
    title: "SDG Gazon",
    description: "Service professionnel de tonte de pelouse, contrats saisonniers, déchaumage, semences et traitements.",
    features: ["Contrats saisonniers", "Déchaumage", "Semences", "Traitements"],
    link: "/services/gazon"
  },
  {
    icon: Snowflake,
    title: "SDG Déneigement",
    description: "Service rapide et fiable pour vos entrées, stationnements et toitures. Appels d'urgence disponibles.",
    features: ["Allées", "Trottoirs", "Toitures", "Appel d'urgence"],
    link: "/services/deneigement"
  },
  {
    icon: Home,
    title: "SDG Gouttières Experts",
    description: "Service complet de nettoyage et réparation de gouttières pour protéger votre maison.",
    features: ["Nettoyage", "Réparation", "Installation", "Inspection"],
    link: "/services/gouttieres"
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Nos Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des solutions complètes pour l'entretien de vos espaces extérieurs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title} className="hover:shadow-lg transition-shadow border-2 hover:border-accent/50">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full">
                    <Link to={service.link}>En savoir plus</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
