import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    author: "Marie Dubois",
    rating: 5,
    date: "Il y a 2 semaines",
    comment: "Service exceptionnel! L'équipe est professionnelle et efficace. Mon gazon n'a jamais été aussi beau.",
  },
  {
    author: "Jean Tremblay",
    rating: 5,
    date: "Il y a 1 mois",
    comment: "Excellent travail d'émondage. Rapides, soigneux et le nettoyage était impeccable. Je recommande!",
  },
  {
    author: "Sophie Martin",
    rating: 5,
    date: "Il y a 3 semaines",
    comment: "Très satisfaite du déneigement cet hiver. Toujours à l'heure et très minutieux. Merci!",
  },
];

export const GoogleReviews = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Star className="h-8 w-8 text-accent fill-accent" />
            <span className="text-4xl font-bold">4.9/5</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">Avis Google</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ce que nos clients disent de nous
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <Card key={index} className="border-2 hover:border-accent/50 transition-all">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-accent/20 mb-2" />
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {review.comment}
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold">{review.author}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
