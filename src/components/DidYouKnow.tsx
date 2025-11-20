import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Leaf, Shield, Clock, TrendingUp, Droplets, TreePine, Snowflake } from "lucide-react";

const facts = [
  {
    icon: Leaf,
    title: "Valeur immobilière",
    description: "Un aménagement paysager professionnel et un entretien régulier peuvent augmenter la valeur de votre propriété de 15 à 20%. C'est l'un des meilleurs investissements pour votre maison!",
    stat: "+20%"
  },
  {
    icon: Shield,
    title: "Prévention des dommages",
    description: "L'élagage professionnel des arbres peut prévenir jusqu'à 90% des dommages causés par les branches mortes ou dangereuses pendant les tempêtes et vents violents.",
    stat: "90%"
  },
  {
    icon: Clock,
    title: "Économie de temps",
    description: "Un contrat saisonnier d'entretien vous fait économiser en moyenne 8 heures par mois, soit 96 heures par an - plus d'une semaine de travail complète!",
    stat: "96h/an"
  },
  {
    icon: TrendingUp,
    title: "Durabilité accrue",
    description: "Une pelouse bien entretenue avec déchaumage et aération réguliers peut durer jusqu'à 50% plus longtemps sans besoin de réensemencement majeur.",
    stat: "+50%"
  },
  {
    icon: Droplets,
    title: "Économie d'eau",
    description: "Un gazon bien aéré et déchaumé absorbe jusqu'à 40% plus d'eau, réduisant considérablement vos besoins en arrosage et votre facture d'eau.",
    stat: "-40%"
  },
  {
    icon: TreePine,
    title: "Santé des arbres",
    description: "L'émondage professionnel au bon moment de l'année peut prolonger la vie d'un arbre de 10 à 15 ans en éliminant les maladies et en favorisant une croissance saine.",
    stat: "+15 ans"
  },
  {
    icon: Snowflake,
    title: "Sécurité hivernale",
    description: "Un déneigement rapide dans les 24 heures suivant une chute de neige réduit de 80% les risques de glissades et chutes sur votre propriété.",
    stat: "-80%"
  },
  {
    icon: Lightbulb,
    title: "Moment optimal",
    description: "Le printemps (avril-mai) et l'automne (septembre-octobre) sont les périodes idéales pour 80% des travaux d'entretien extérieur au Québec.",
    stat: "Printemps/Automne"
  }
];

export const DidYouKnow = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-4">
            <Lightbulb className="h-5 w-5 text-accent" />
            <span className="text-sm font-semibold text-accent">Saviez-vous que?</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">Faits Intéressants</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez pourquoi l'entretien professionnel fait toute la différence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <Card 
                key={index} 
                className="border-2 hover:border-accent/50 transition-all hover:shadow-xl hover:-translate-y-1 duration-300 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />
                <CardHeader>
                  <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/5 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-accent" />
                  </div>
                  <div className="flex items-baseline justify-between">
                    <CardTitle className="text-lg">{fact.title}</CardTitle>
                    <span className="text-2xl font-bold text-accent">{fact.stat}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {fact.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Ces statistiques démontrent l'importance d'un entretien professionnel régulier. 
            Chez SDG Entreprise, nous mettons notre expertise à votre service pour maximiser ces bénéfices.
          </p>
        </div>
      </div>
    </section>
  );
};