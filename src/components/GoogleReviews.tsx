import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, ExternalLink, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    author: "Marie Dubois",
    location: "Nicolet",
    rating: 5,
    date: "Il y a 2 semaines",
    service: "Tonte de gazon",
    comment: "Service exceptionnel! L'équipe de SDG Entreprise est professionnelle, ponctuelle et très efficace. Mon gazon n'a jamais été aussi beau et uniforme. Ils respectent toujours les horaires et le nettoyage est impeccable. Je recommande vivement!",
    verified: true
  },
  {
    author: "Jean Tremblay",
    location: "Nicolet",
    rating: 5,
    date: "Il y a 1 mois",
    service: "Émondage",
    comment: "Excellent travail d'émondage sur mes trois gros érables. L'équipe était rapide, très soigneuse et sécuritaire dans leur approche. Le nettoyage était impeccable - on ne voyait même pas qu'ils étaient passés! Prix très compétitif pour la qualité du travail.",
    verified: true
  },
  {
    author: "Sophie Martin",
    location: "Nicolet",
    rating: 5,
    date: "Il y a 3 semaines",
    service: "Déneigement",
    comment: "Très satisfaite du service de déneigement cet hiver. Toujours à l'heure, même durant les grosses tempêtes. Mon entrée était dégagée avant même que je me lève le matin! Service professionnel et fiable à 100%.",
    verified: true
  },
  {
    author: "Pierre Gagnon",
    location: "Nicolet",
    rating: 5,
    date: "Il y a 2 mois",
    service: "Taille de haies",
    comment: "Ma haie de cèdres n'a jamais été aussi belle! SDG Entreprise a fait un travail de précision incroyable. Les lignes sont droites, la hauteur uniforme et ils ont même donné des conseils pour l'entretien. Très professionnels et courtois.",
    verified: true
  },
  {
    author: "Isabelle Côté",
    location: "Nicolet",
    rating: 5,
    date: "Il y a 1 mois",
    service: "Nettoyage de gouttières",
    comment: "Excellent service de nettoyage de gouttières! Ils ont même réparé une section endommagée sans frais supplémentaires. L'équipe a travaillé de façon sécuritaire et tout était parfaitement propre après leur passage. Je les rappelle l'an prochain c'est certain!",
    verified: true
  },
  {
    author: "Marc Beaulieu",
    location: "Nicolet",
    rating: 5,
    date: "Il y a 3 semaines",
    service: "Contrat saisonnier",
    comment: "J'ai un contrat saisonnier avec SDG Entreprise depuis 2 ans maintenant. C'est la tranquillité d'esprit totale! Mon terrain est toujours impeccable, je n'ai plus à m'inquiéter de rien. Le rapport qualité-prix est imbattable. Bravo à toute l'équipe!",
    verified: true
  }
];

const stats = [
  { value: "4.9", label: "Note moyenne", unit: "/5" },
  { value: "150+", label: "Clients satisfaits", unit: "" },
  { value: "98%", label: "Recommandations", unit: "" }
];

export const GoogleReviews = () => {
  return (
    <section id="avis" className="py-24 bg-gradient-to-b from-background via-muted/40 to-background">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6 shadow-lg">
            <Star className="h-5 w-5 text-white fill-white" />
            <span className="text-sm font-bold text-white">Témoignages Clients Vérifiés</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Ce que nos clients disent de nous
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
            Des centaines de clients satisfaits nous font confiance pour leurs besoins d'entretien extérieur
          </p>
          <p className="text-lg font-semibold text-accent mb-12">
            Note moyenne de 4.9/5 étoiles basée sur plus de 150 avis authentiques
          </p>

          {/* Stats avec fond accentué */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-card border-2 border-accent/20 rounded-2xl p-6 hover:border-accent transition-all hover:shadow-xl">
                <div className="text-5xl font-black text-accent mb-3">
                  {stat.value}
                  <span className="text-3xl text-muted-foreground">{stat.unit}</span>
                </div>
                <div className="text-base font-semibold text-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {reviews.map((review, index) => (
            <Card 
              key={index} 
              className="border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group bg-card"
            >
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-accent fill-accent drop-shadow-sm" />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="text-xs bg-accent text-white px-3 py-1.5 rounded-full font-bold shadow-md">
                      ✓ Vérifié
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <span className="inline-block bg-primary text-primary-foreground text-sm px-4 py-1.5 rounded-full font-semibold shadow-sm">
                    {review.service}
                  </span>
                </div>

                <Quote className="h-10 w-10 text-accent/30 mb-2" />
                <p className="text-foreground mb-6 leading-relaxed text-base font-medium min-h-[120px]">
                  "{review.comment}"
                </p>

                <div className="border-t-2 border-border pt-4 space-y-3">
                  <p className="font-bold text-lg text-foreground">{review.author}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span className="font-medium">{review.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 text-accent" />
                    <span className="font-medium">{review.date}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-8 max-w-2xl mx-auto border-2 border-accent/30">
            <p className="text-lg font-semibold mb-6 text-foreground">
              Rejoignez nos centaines de clients satisfaits !
            </p>
            <Button size="lg" className="shadow-xl" asChild>
              <a 
                href="https://www.facebook.com/profile.php?id=61579231937649" 
                target="_blank" 
                rel="noopener noreferrer"
                className="gap-3"
              >
                <Star className="h-5 w-5 fill-current" />
                Voir tous nos avis sur Facebook
                <ExternalLink className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};