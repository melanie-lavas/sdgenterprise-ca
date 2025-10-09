import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Leaf, Shield, Clock } from "lucide-react";

const facts = [
  {
    icon: Leaf,
    title: "Entretien régulier",
    description: "Un entretien régulier de votre pelouse et de vos arbres peut augmenter la valeur de votre propriété jusqu'à 15%.",
  },
  {
    icon: Shield,
    title: "Sécurité avant tout",
    description: "Un élagage professionnel peut prévenir jusqu'à 90% des dommages causés par les branches mortes pendant les tempêtes.",
  },
  {
    icon: Clock,
    title: "Meilleur moment",
    description: "Le printemps et l'automne sont les périodes idéales pour la plupart des travaux d'entretien extérieur.",
  },
];

export const DidYouKnow = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
            <Lightbulb className="h-8 w-8 text-accent" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Saviez-vous que...</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des faits intéressants sur l'entretien extérieur
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <Card key={index} className="border-2 hover:border-accent/50 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{fact.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {fact.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
