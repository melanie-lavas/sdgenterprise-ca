import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Phone, Facebook } from "lucide-react";
import gouttieresImage from "@/assets/service-gouttieres.jpg";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const GouttieresPage = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Nettoyage et Réparation de Gouttières Nicolet | Installation | SDG</title>
        <meta name="description" content="Service professionnel de nettoyage, réparation et installation de gouttières à Nicolet. Débouchage descentes pluviales, protecteurs de gouttières. Travail sécuritaire garanti. ☎️ 819-313-8919" />
        <meta name="keywords" content="nettoyage gouttières Nicolet, réparation gouttières, installation gouttières, débouchage gouttières, protecteurs gouttières, service gouttières Nicolet, entretien gouttières" />
        <link rel="canonical" href="https://sdgenterprise.ca/services/gouttieres" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca/services/gouttieres" />
        <meta property="og:title" content="Nettoyage et Réparation Gouttières Nicolet | SDG" />
        <meta property="og:description" content="Service complet de gouttières à Nicolet. Nettoyage, réparation et installation professionnelle!" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Nettoyage et Réparation de Gouttières",
            "provider": {
              "@type": "LocalBusiness",
              "name": "SDG Entreprise",
              "telephone": "819-313-8919",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Nicolet",
                "addressRegion": "QC",
                "addressCountry": "CA"
              }
            },
            "areaServed": "Nicolet",
            "description": "Service professionnel de nettoyage, réparation et installation de gouttières à Nicolet"
          })}
        </script>
      </Helmet>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src={gouttieresImage} 
              alt="Service de nettoyage et réparation de gouttières" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">SDG Gouttières Experts</h1>
            <p className="text-xl max-w-2xl">Protection complète pour votre système de drainage</p>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Protégez votre maison avec des gouttières en santé</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Des gouttières bien entretenues sont essentielles pour protéger votre maison contre les dégâts d'eau. Notre équipe spécialisée offre un service complet de nettoyage, réparation et installation de gouttières pour assurer le bon drainage de votre toiture.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Que vos gouttières soient obstruées par des feuilles et débris, endommagées par le temps ou que vous ayez besoin d'une nouvelle installation, nous avons la solution pour vous.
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
                  <Button size="lg" variant="outline" asChild>
                    <a href="https://www.facebook.com/profile.php?id=61580244167893" target="_blank" rel="noopener noreferrer">
                      <Facebook className="mr-2 h-4 w-4" />
                      Facebook
                    </a>
                  </Button>
                </div>
              </div>
              <div>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-6">Nos Services Gouttières</h3>
                    <ul className="space-y-4">
                      {[
                        "Nettoyage complet de gouttières",
                        "Débouchage de descentes pluviales",
                        "Réparation de gouttières",
                        "Remplacement de sections endommagées",
                        "Installation de nouvelles gouttières",
                        "Installation de protecteurs de gouttières",
                        "Inspection et évaluation",
                        "Service préventif saisonnier"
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
            <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir SDG Gouttières Experts ?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Service Complet</h3>
                  <p className="text-muted-foreground">
                    Du nettoyage à l'installation, nous gérons tous vos besoins en gouttières.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Travail Sécuritaire</h3>
                  <p className="text-muted-foreground">
                    Équipement de sécurité professionnel pour tous travaux en hauteur.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Garantie de Qualité</h3>
                  <p className="text-muted-foreground">
                    Matériaux de qualité et installation garantie pour votre tranquillité d'esprit.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-accent text-accent-foreground">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Protégez votre maison dès maintenant</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Contactez-nous pour un nettoyage ou une inspection de vos gouttières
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

export default GouttieresPage;
