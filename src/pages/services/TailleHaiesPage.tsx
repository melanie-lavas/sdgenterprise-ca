import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Phone, Facebook } from "lucide-react";
import haiesImage from "@/assets/service-haies.jpg";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const TailleHaiesPage = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Taille de Haies et Arbustes Nicolet | Service Professionnel | SDG</title>
        <meta name="description" content="Service professionnel de taille de haies de cèdres et arbustes à Nicolet. Finitions impeccables, taille architecturale, nettoyage inclus. Experts en taille ornementale. ☎️ 819-313-8919" />
        <meta name="keywords" content="taille haies Nicolet, taille haies cèdres, taille arbustes Nicolet, taille ornementale, mise en forme haies, paysagiste Nicolet, entretien haies, taille troènes" />
        <link rel="canonical" href="https://sdgenterprise.ca/services/taille-haies" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca/services/taille-haies" />
        <meta property="og:title" content="Taille de Haies et Arbustes Nicolet | SDG" />
        <meta property="og:description" content="Service professionnel de taille de haies et arbustes à Nicolet. Finitions impeccables!" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Taille de Haies et Arbustes",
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
            "description": "Service professionnel de taille de haies de cèdres et arbustes ornementaux à Nicolet"
          })}
        </script>
      </Helmet>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src={haiesImage} 
              alt="Service de taille de haies professionnel" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">SDG Taille Haies</h1>
            <p className="text-xl max-w-2xl">Taille professionnelle pour des haies impeccables</p>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Des haies taillées à la perfection</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  La taille de haies est un art qui demande précision et expertise. Notre équipe spécialisée transforme vos haies et arbustes en véritables œuvres d'art paysager. Que ce soit pour des haies de cèdres, de troènes ou d'autres essences, nous garantissons un résultat net et uniforme.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Un entretien régulier de vos haies améliore non seulement l'esthétique de votre propriété, mais assure également la santé et la longévité de vos végétaux.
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
                    <a href="https://www.facebook.com/profile.php?id=61580525523165" target="_blank" rel="noopener noreferrer">
                      <Facebook className="mr-2 h-4 w-4" />
                      Facebook
                    </a>
                  </Button>
                </div>
              </div>
              <div>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-6">Nos Services</h3>
                    <ul className="space-y-4">
                      {[
                        "Taille de haies de cèdres",
                        "Taille de haies de troènes",
                        "Taille d'arbustes ornementaux",
                        "Mise en forme architecturale",
                        "Taille de rafraîchissement",
                        "Taille de rajeunissement",
                        "Nettoyage complet après intervention",
                        "Ramassage et disposition des déchets"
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
            <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir SDG Taille Haies ?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Précision Professionnelle</h3>
                  <p className="text-muted-foreground">
                    Notre équipe maîtrise les techniques de taille pour des résultats impeccables.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Finitions Soignées</h3>
                  <p className="text-muted-foreground">
                    Attention aux détails et finitions parfaites pour sublimer votre propriété.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Nettoyage Inclus</h3>
                  <p className="text-muted-foreground">
                    Nous ramassons et disposons de tous les résidus de taille après notre passage.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-accent text-accent-foreground">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Donnez une nouvelle vie à vos haies</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Contactez-nous pour une taille professionnelle de vos haies et arbustes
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

export default TailleHaiesPage;
