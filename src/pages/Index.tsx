import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Team } from "@/components/Team";
import { Gallery } from "@/components/Gallery";
import { GoogleReviews } from "@/components/GoogleReviews";
import { DidYouKnow } from "@/components/DidYouKnow";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Tonte de Pelouse Nicolet | Élagage Émondage Professionnel | SDG Entreprise</title>
        <meta name="description" content="🌿 Tonte de pelouse et élagage professionnel à Nicolet. Émondage d'arbres, taille de haies, entretien paysager. Équipe certifiée, soumission GRATUITE! ☎️ 819-313-8919" />
        <meta name="keywords" content="tonte de pelouse Nicolet, tonte pelouse Nicolet, tonte gazon Nicolet, élagage Nicolet, émondage Nicolet, élagage émondage Nicolet, élagage arbres Nicolet, émondage arbres Nicolet, taille de haies Nicolet, entretien pelouse Nicolet, coupe gazon Nicolet, paysagiste Nicolet, entretien paysager Nicolet, abattage arbres Nicolet, SDG Entreprise, Centre-du-Québec" />
        <link rel="canonical" href="https://sdgenterprise.ca" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca" />
        <meta property="og:title" content="Tonte de Pelouse & Élagage Nicolet | SDG Entreprise" />
        <meta property="og:description" content="Tonte de pelouse, élagage et émondage professionnel à Nicolet. Soumission gratuite! ☎️ 819-313-8919" />
        <meta property="og:image" content="https://sdgenterprise.ca/og-image.jpg" />
        <meta property="og:locale" content="fr_CA" />
        <meta property="og:site_name" content="SDG Entreprise - Tonte Pelouse & Élagage" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tonte de Pelouse & Élagage Nicolet | SDG Entreprise" />
        <meta name="twitter:description" content="Tonte de pelouse, élagage et émondage professionnel à Nicolet. ☎️ 819-313-8919" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://sdgenterprise.ca",
            "name": "SDG Entreprise - Tonte de Pelouse & Élagage",
            "image": "https://sdgenterprise.ca/logo.png",
            "telephone": "+1-819-313-8919",
            "email": "info@sdgenterprise.ca",
            "description": "Service professionnel de tonte de pelouse, élagage, émondage d'arbres et taille de haies à Nicolet.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Nicolet",
              "addressRegion": "QC",
              "addressCountry": "CA"
            },
            "url": "https://sdgenterprise.ca",
            "priceRange": "$$",
            "areaServed": ["Nicolet", "Bécancour", "Trois-Rivières", "Centre-du-Québec"],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Services paysagers",
              "itemListElement": [
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Tonte de pelouse"}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Élagage d'arbres"}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Émondage"}},
                {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Taille de haies"}}
              ]
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "47"
            }
          })}
        </script>
      </Helmet>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Team />
        <Gallery />
        <GoogleReviews />
        <DidYouKnow />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default Index;
