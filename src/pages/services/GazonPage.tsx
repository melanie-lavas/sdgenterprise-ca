import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Facebook } from "lucide-react";
import gazonImage from "@/assets/tondeuses-residentiel.jpg";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const GazonPage = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Tonte de Pelouse Nicolet | Tonte Gazon Professionnel | SDG Entreprise</title>
        <meta name="description" content="🌱 Tonte de pelouse professionnelle à Nicolet. Contrats saisonniers, déchaumage, aération, fertilisation. Service résidentiel et commercial. ☎️ 819-313-8919 Soumission GRATUITE!" />
        <meta name="keywords" content="tonte de pelouse Nicolet, tonte pelouse Nicolet, tonte gazon Nicolet, coupe gazon Nicolet, entretien pelouse Nicolet, contrat tonte saisonnier, déchaumage Nicolet, aération pelouse Nicolet, fertilisation gazon, paysagiste Nicolet, entretien paysager Nicolet, service pelouse résidentiel, tonte commerciale Nicolet" />
        <link rel="canonical" href="https://sdgenterprise.ca/services/gazon" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca/services/gazon" />
        <meta property="og:title" content="Tonte de Pelouse Nicolet | Tonte Gazon | SDG Entreprise" />
        <meta property="og:description" content="Tonte de pelouse professionnelle à Nicolet. Contrats saisonniers disponibles. ☎️ 819-313-8919" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Tonte de Pelouse",
            "name": "Tonte de Pelouse et Entretien de Gazon",
            "provider": {
              "@type": "LocalBusiness",
              "name": "SDG Entreprise",
              "telephone": "+1-819-313-8919",
              "email": "info@sdgenterprise.ca",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Nicolet",
                "addressRegion": "QC",
                "addressCountry": "CA"
              }
            },
            "areaServed": ["Nicolet", "Bécancour", "Trois-Rivières", "Centre-du-Québec"],
            "description": "Service professionnel de tonte de pelouse et entretien de gazon avec contrats saisonniers à Nicolet",
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "priceCurrency": "CAD"
              }
            }
          })}
        </script>
      </Helmet>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src={gazonImage} 
              alt="Service de tonte de gazon professionnel" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">Tonte de Gazon</h1>
            <p className="text-xl max-w-2xl">Service professionnel de tonte et d'entretien de pelouse</p>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Un gazon parfait tout l'été</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Notre équipe d'experts en entretien de pelouse vous offre un service complet pour maintenir votre gazon en santé et impeccable toute la saison. De la tonte régulière aux traitements spécialisés, nous prenons soin de votre pelouse comme si c'était la nôtre.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Avec nos contrats saisonniers, vous n'avez plus à vous soucier de votre pelouse. Nous nous occupons de tout, de façon professionnelle et ponctuelle.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <Link to="/#contact">Obtenir une soumission</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="https://www.facebook.com/profile.php?id=100093129186184" target="_blank" rel="noopener noreferrer">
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
                        "Tonte de pelouse régulière",
                        "Contrats saisonniers personnalisés",
                        "Déchaumage professionnel",
                        "Semences",
                        "Traitements fertilisants",
                        "Aération du sol",
                        "Contrôle des mauvaises herbes",
                        "Bordures et finitions soignées",
                        "Ramassage de feuilles",
                        "Ouverture et fermeture de terrains"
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
            <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir SDG Gazon ?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Expertise Reconnue</h3>
                  <p className="text-muted-foreground">
                    Des années d'expérience dans l'entretien de pelouses résidentielles et commerciales.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Équipement Professionnel</h3>
                  <p className="text-muted-foreground">
                    Nous utilisons du matériel de qualité supérieure pour des résultats impeccables.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">Service Fiable</h3>
                  <p className="text-muted-foreground">
                    Ponctualité et constance garanties avec nos contrats saisonniers.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-accent text-accent-foreground">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Prêt pour une pelouse parfaite ?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Contactez-nous dès aujourd'hui pour une soumission gratuite et sans engagement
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

export default GazonPage;
