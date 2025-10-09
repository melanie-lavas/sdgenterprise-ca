import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Users } from "lucide-react";

const teamMembers = [
  {
    name: "L'équipe SDG",
    role: "Experts en entretien extérieur",
    description: "Notre équipe est composée de professionnels passionnés et expérimentés, dédiés à l'excellence dans tous nos services.",
  },
];

export const Team = () => {
  return (
    <section id="team" className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
            <Users className="h-8 w-8 text-accent" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Notre Équipe</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des professionnels qualifiés à votre service
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 hover:border-accent/50 transition-all">
            <CardHeader className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-accent/70 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="h-12 w-12 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-bold">{teamMembers[0].name}</h3>
              <p className="text-accent font-semibold">{teamMembers[0].role}</p>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {teamMembers[0].description}
              </p>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">15+</div>
                  <div className="text-sm text-muted-foreground">Années d'expérience</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">500+</div>
                  <div className="text-sm text-muted-foreground">Clients satisfaits</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">100%</div>
                  <div className="text-sm text-muted-foreground">Professionnel</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
