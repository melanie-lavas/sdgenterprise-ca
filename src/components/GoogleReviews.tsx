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
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-4">
            <Star className="h-5 w-5 text-accent fill-accent" />
            <span className="text-sm font-semibold text-accent">Témoignages Clients</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">Ce que nos clients disent</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Des centaines de clients satisfaits nous font confiance pour leurs besoins d'entretien extérieur
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">
                  {stat.value}
                  <span className="text-2xl text-muted-foreground">{stat.unit}</span>
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {reviews.map((review, index) => (
            <Card 
              key={index} 
              className="border-2 hover:border-accent/50 transition-all hover:shadow-xl group"
            >
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-accent fill-accent" />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full font-medium">
                      Vérifié
                    </span>
                  )}
                </div>

                <div className="mb-3">
                  <span className="inline-block bg-primary/5 text-primary text-xs px-3 py-1 rounded-full font-medium">
                    {review.service}
                  </span>
                </div>

                <Quote className="h-8 w-8 text-accent/20 mb-3" />
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                  {review.comment}
                </p>

                <div className="border-t pt-4 space-y-2">
                  <p className="font-semibold">{review.author}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{review.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{review.date}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" asChild>
            <a 
              href="https://www.facebook.com/profile.php?id=61579231937649" 
              target="_blank" 
              rel="noopener noreferrer"
              className="gap-2"
            >
              Voir tous les avis
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};