import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Phone, Facebook } from "lucide-react";
import deneigementImage from "@/assets/service-deneigement.jpg";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const DeneigementPage = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Déneigement Résidentiel et Commercial Nicolet | Service 24/7 | SDG Entreprise</title>
        <meta name="description" content="Service de déneigement professionnel à Nicolet. Déneigement résidentiel, commercial et urgence 24/7. Intervention rapide après tempête. ☎️ 819-313-8919" />
        <meta name="keywords" content="déneigement Nicolet, déneigement résidentiel, déneigement commercial, déneigement urgence 24/7, contrat déneigement saisonnier, épandage sel, déneigement toiture, service hiver Nicolet" />
        <link rel="canonical" href="https://sdgenterprise.ca/services/deneigement" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca/services/deneigement" />
        <meta property="og:title" content="Déneigement 24/7 Nicolet | SDG Entreprise" />
        <meta property="og:description" content="Service de déneigement professionnel à Nicolet. Urgence 24/7. ☎️ 819-313-8919" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Déneigement",
            "provider": {
              "@type": "LocalBusiness",
              "name": "SDG Entreprise",
              "telephone": "819-313-8919",
              "email": "info@sdgenterprise.ca",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Nicolet",
                "addressRegion": "QC",
                "addressCountry": "CA"
              }
            },
            "areaServed": "Nicolet",
            "availableChannel": {
              "@type": "ServiceChannel",
              "availableLanguage": "French",
              "serviceLocation": "Nicolet, QC"
            },
            "hoursAvailable": "24/7",
            "description": "Service de déneigement résidentiel et commercial disponible 24/7 à Nicolet"
          })}
        </script>
      </Helmet>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src={deneigementImage} 
              alt="Service de déneigement professionnel" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">Déneigement</h1>
            <p className="text-xl max-w-2xl">Service rapide et fiable pour l'hiver québécois</p>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Déneigement professionnel et rapide</h2>
                 <p className="text-lg text-muted-foreground mb-6">
                  L'hiver au Québec peut être rigoureux, mais avec SDG Entreprise, vous n'avez plus à vous inquiéter. Notre équipe intervient rapidement pour dégager vos entrées, stationnements et toitures, garantissant votre sécurité et votre confort durant toute la saison hivernale.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Disponibles 24/7 pour les appels d'urgence, nous sommes votre partenaire de confiance pour affronter l'hiver en toute sérénité.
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
                    <a href="https://www.facebook.com/profile.php?id=61579231937649" target="_blank" rel="noopener noreferrer">
                      <Facebook className="mr-2 h-4 w-4" />
                      Facebook
                    </a>
                  </Button>
                </div>
                <div className="mt-6 flex items-center gap-2 text-accent">
                  <Clock className="h-5 w-5" />
                  <span className="font-semibold">Service d'urgence disponible 24/7</span>
                </div>
              </div>
              <div>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-6">Nos Services Hiver</h3>
                    <ul className="space-y-4">
                      {[
                        "Déneigement manuel d'entrées résidentielles",
                        "Dégagement de trottoirs",
                        "Déneigement de toitures",
                        "Épandage de sel et abrasifs",
                        "Service d'urgence 24/7",
                        "Contrats saisonniers disponibles",
                        "Intervention rapide après chaque tempête"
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
            <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir SDG Entreprise ?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Disponibilité 24/7</h3>
                  <p className="text-muted-foreground">
                    Service d'urgence disponible en tout temps, même lors des plus grosses tempêtes.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Intervention Rapide</h3>
                  <p className="text-muted-foreground">
                    Notre équipe intervient rapidement après chaque chute de neige pour votre sécurité.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Équipement Performant</h3>
                  <p className="text-muted-foreground">
                    Machinerie moderne et efficace adaptée à tous types de terrains.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-accent text-accent-foreground">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Préparez votre hiver dès maintenant</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Réservez votre contrat de déneigement et profitez d'un hiver sans souci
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

export default DeneigementPage;
