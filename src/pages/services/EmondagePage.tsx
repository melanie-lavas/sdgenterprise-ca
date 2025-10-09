import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Phone, Shield } from "lucide-react";
import emondageImage from "@/assets/service-emondage.jpg";
import { Link } from "react-router-dom";

const EmondagePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src={emondageImage} 
              alt="Service d'émondage et élagage professionnel" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">SDG Émondage & Élagage</h1>
            <p className="text-xl max-w-2xl">Experts en abattage, élagage et émondage d'arbres</p>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Sécurité et expertise arboricole</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  L'émondage et l'élagage d'arbres sont des opérations délicates qui requièrent expertise et équipement professionnel. Notre équipe certifiée intervient en toute sécurité pour l'abattage d'arbres dangereux, le défrichage de terrains et l'élagage d'entretien.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Que ce soit pour éliminer des branches mortes menaçantes, abattre un arbre dangereux ou défricher un terrain, nous garantissons un travail sécuritaire et professionnel.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <Link to="/#contact">Obtenir une soumission</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="tel:819-313-8919">
                      <Phone className="mr-2 h-4 w-4" />
                      819-313-8919
                    </a>
                  </Button>
                </div>
                <div className="mt-6 flex items-center gap-2 text-accent">
                  <Shield className="h-5 w-5" />
                  <span className="font-semibold">Entièrement assurés et certifiés</span>
                </div>
              </div>
              <div>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-6">Nos Services Arboricoles</h3>
                    <ul className="space-y-4">
                      {[
                        "Abattage d'arbres dangereux",
                        "Élagage d'entretien et sécuritaire",
                        "Émondage professionnel",
                        "Défrichage de terrains",
                        "Essouchage et enlèvement de souches",
                        "Haubanage d'arbres",
                        "Diagnostic de santé des arbres",
                        "Nettoyage et disposition des débris"
                      ].map((service) => (
                        <li key={service} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir SDG Émondage ?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Sécurité Garantie</h3>
                  <p className="text-muted-foreground">
                    Équipe certifiée et entièrement assurée pour tous travaux en hauteur.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Équipement Spécialisé</h3>
                  <p className="text-muted-foreground">
                    Machinerie moderne et équipement de sécurité professionnel pour tous travaux.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Expertise Reconnue</h3>
                  <p className="text-muted-foreground">
                    Arboristes expérimentés pour évaluer et intervenir sur vos arbres.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-accent text-accent-foreground">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Besoin d'un service d'émondage ?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Contactez nos experts pour une évaluation gratuite de vos arbres
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/#contact">Demander une soumission gratuite</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EmondagePage;
