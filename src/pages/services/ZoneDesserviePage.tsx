import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const zones = [
  {
    region: "Centre-du-Québec",
    cities: [
      "Nicolet",
      "Bécancour",
      "Baie-du-Febvre",
      "La Visitation-de-Yamaska",
      "Pierreville",
      "Saint-François-du-Lac",
      "Saint-Zéphirin-de-Courval",
      "Saint-Elphège",
      "Sainte-Monique",
      "Grand-Saint-Esprit",
      "Sainte-Perpétue",
      "Saint-Léonard-d'Aston",
      "Saint-Wenceslas",
      "Saint-Célestin",
      "Sainte-Eulalie",
      "Aston-Jonction"
    ]
  },
  {
    region: "Mauricie (Sud)",
    cities: [
      "Yamachiche",
      "Louiseville",
      "Maskinongé",
      "Saint-Justin",
      "Saint-Léon-le-Grand",
      "Sainte-Ursule"
    ]
  },
  {
    region: "Montérégie (Nord)",
    cities: [
      "Sorel-Tracy",
      "Yamaska",
      "Saint-David",
      "Saint-Gérard-Majella",
      "Saint-Michel-d'Yamaska"
    ]
  }
];

const services = [
  "Élagage et Émondage d'arbres",
  "Taille de haies professionnelle",
  "Abattage d'arbres",
  "Tonte de gazon saisonnière",
  "Déneigement résidentiel et commercial",
  "Nettoyage de gouttières"
];

export default function ZoneDesserviePage() {
  return (
    <>
      <Helmet>
        <title>Zone Desservie | SDG Entreprise - Élagage Émondage Nicolet et environs</title>
        <meta 
          name="description" 
          content="SDG Entreprise dessert Nicolet, Bécancour, Sorel-Tracy et plus de 25 villes au Centre-du-Québec. Services d'élagage, émondage, taille de haies et déneigement." 
        />
        <meta 
          name="keywords" 
          content="zone desservie, Nicolet, Bécancour, Centre-du-Québec, élagage, émondage, taille haies, déneigement, Sorel-Tracy" 
        />
        <link rel="canonical" href="https://sdgenterprise.ca/zone-desservie" />
        <meta property="og:title" content="Zone Desservie | SDG Entreprise - Nicolet et environs" />
        <meta property="og:description" content="Découvrez les villes desservies par SDG Entreprise pour vos services d'élagage, émondage, taille de haies et déneigement." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "SDG Entreprise",
            "description": "Services d'élagage, émondage, taille de haies et déneigement à Nicolet et environs",
            "areaServed": zones.flatMap(zone => zone.cities).map(city => ({
              "@type": "City",
              "name": city
            })),
            "telephone": "819-313-8919",
            "email": "info@sdgenterprise.ca"
          })}
        </script>
      </Helmet>
      
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
          <div className="container text-center">
            <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6 shadow-lg">
              <MapPin className="h-5 w-5 text-white" />
              <span className="text-sm font-bold text-white">Notre Territoire</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Zone Desservie
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              SDG Entreprise offre ses services d'élagage, émondage, taille de haies et déneigement 
              dans plus de <strong className="text-foreground">25 villes</strong> au Centre-du-Québec et environs.
            </p>
            
            {/* Bouton d'appel proéminent */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg py-6 shadow-xl" asChild>
                <a href="tel:819-313-8919">
                  <Phone className="h-5 w-5 mr-2" />
                  Appelez maintenant: 819-313-8919
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg py-6" asChild>
                <Link to="/#contact">Demander une soumission gratuite</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Services disponibles */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-10">Services disponibles dans toutes nos zones</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {services.map((service) => (
                <div key={service} className="flex items-center gap-3 bg-card p-4 rounded-lg border shadow-sm">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-sm md:text-base font-medium">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Zones par région */}
        <section className="py-20">
          <div className="container">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Villes desservies</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Nous nous déplaçons dans toutes ces municipalités pour vous offrir un service de qualité
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {zones.map((zone) => (
                <Card key={zone.region} className="border-2 hover:border-accent/50 transition-all hover:shadow-lg">
                  <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5">
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <MapPin className="h-5 w-5 text-accent" />
                      {zone.region}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ul className="space-y-2">
                      {zone.cities.map((city) => (
                        <li key={city} className="flex items-center gap-2 text-foreground">
                          <div className="w-2 h-2 rounded-full bg-accent" />
                          {city}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 bg-gradient-to-br from-primary to-accent text-white">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Votre ville n'est pas listée?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Contactez-nous! Nous pouvons nous déplacer dans d'autres secteurs selon la demande.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg py-6 shadow-xl" asChild>
                <a href="tel:819-313-8919">
                  <Phone className="h-5 w-5 mr-2" />
                  819-313-8919
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg py-6 bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                <a href="mailto:info@sdgenterprise.ca">info@sdgenterprise.ca</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}
