import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TreePine, Shield, Phone, CheckCircle, AlertTriangle, Truck, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { FloatingCallButton } from "@/components/FloatingCallButton";

const services = [
  {
    title: "Abattage d'arbres",
    description: "Abattage sécuritaire d'arbres de toutes tailles avec équipement professionnel"
  },
  {
    title: "Défrichage",
    description: "Nettoyage complet de terrains boisés pour projets de construction ou aménagement"
  },
  {
    title: "Déssouchage",
    description: "Enlèvement complet des souches avec broyage ou extraction mécanique"
  },
  {
    title: "Évacuation des débris",
    description: "Transport et disposition écologique de tous les débris de bois et branches"
  }
];

const benefits = [
  {
    icon: Shield,
    title: "Sécurité maximale",
    description: "Équipement professionnel et protocoles de sécurité stricts"
  },
  {
    icon: AlertTriangle,
    title: "Évaluation gratuite",
    description: "Analyse complète des risques avant toute intervention"
  },
  {
    icon: Truck,
    title: "Nettoyage complet",
    description: "Aucun débris laissé sur place, terrain propre garanti"
  },
  {
    icon: Leaf,
    title: "Approche écologique",
    description: "Recyclage du bois et disposition responsable des matériaux"
  }
];

export default function AbattagePage() {
  return (
    <>
      <Helmet>
        <title>Abattage d'Arbres Nicolet | SDG Entreprise - Service Professionnel Sécuritaire</title>
        <meta 
          name="description" 
          content="Service professionnel d'abattage d'arbres à Nicolet. Défrichage, déssouchage et évacuation de débris. Équipe expérimentée, sécurité garantie. Soumission gratuite ☎️ 819-313-8919" 
        />
        <meta 
          name="keywords" 
          content="abattage arbres Nicolet, abattage arbres Centre-du-Québec, défrichage terrain, déssouchage, coupe arbres, abattage sécuritaire, enlèvement arbres, SDG Entreprise" 
        />
        <link rel="canonical" href="https://sdgenterprise.ca/services/abattage" />
        <meta property="og:title" content="Abattage d'Arbres Nicolet | SDG Entreprise" />
        <meta property="og:description" content="Service professionnel d'abattage d'arbres à Nicolet. Défrichage, déssouchage et évacuation de débris. ☎️ 819-313-8919" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Abattage d'arbres",
            "provider": {
              "@type": "LocalBusiness",
              "name": "SDG Entreprise",
              "telephone": "819-313-8919",
              "email": "info@sdgenterprise.ca"
            },
            "areaServed": "Nicolet, Centre-du-Québec",
            "description": "Service professionnel d'abattage d'arbres incluant défrichage et déssouchage"
          })}
        </script>
      </Helmet>
      
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-primary/10 via-accent/5 to-background overflow-hidden">
          <div className="container relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6 shadow-lg">
                <TreePine className="h-5 w-5 text-white" />
                <span className="text-sm font-bold text-white">Service d'Abattage</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Abattage d'Arbres Professionnel
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Abattage sécuritaire, défrichage et déssouchage par une équipe expérimentée. 
                Service complet incluant l'évacuation des débris.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-lg py-6 shadow-xl" asChild>
                  <a href="tel:819-313-8919">
                    <Phone className="h-5 w-5 mr-2" />
                    Appelez maintenant
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="text-lg py-6" asChild>
                  <Link to="/#contact">Soumission gratuite</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Nos services d'abattage</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {services.map((service) => (
                <Card key={service.title} className="border-2 hover:border-accent/50 transition-all hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <CheckCircle className="h-6 w-6 text-accent" />
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Avantages */}
        <section className="py-20">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Pourquoi nous choisir?</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Une équipe professionnelle et expérimentée pour tous vos besoins d'abattage
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <Card key={benefit.title} className="text-center border-2 hover:border-accent/50 transition-all">
                    <CardContent className="pt-6">
                      <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-7 w-7 text-accent" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-primary to-accent text-white">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Besoin d'abattre un arbre?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Obtenez une évaluation gratuite et une soumission détaillée pour votre projet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg py-6 shadow-xl" asChild>
                <a href="tel:819-313-8919">
                  <Phone className="h-5 w-5 mr-2" />
                  819-313-8919
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg py-6 bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/#contact">Demander une soumission</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      <FloatingCallButton />
    </>
  );
}
