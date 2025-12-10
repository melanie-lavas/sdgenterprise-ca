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
        <title>Élagage et Émondage Nicolet | SDG Entreprise - Service Professionnel d'Arbres</title>
        <meta name="description" content="Spécialiste en élagage et émondage d'arbres à Nicolet. Service professionnel d'entretien d'arbres, taille, abattage sécuritaire. Équipe certifiée, soumission gratuite. ☎️ 819-313-8919" />
        <meta name="keywords" content="élagage Nicolet, émondage Nicolet, émondage arbres, élagage arbres, taille arbres Nicolet, abattage arbres Nicolet, arboriculture Nicolet, entretien arbres, élagage professionnel, émondage professionnel, SDG Entreprise, Centre-du-Québec" />
        <link rel="canonical" href="https://sdgenterprise.ca" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca" />
        <meta property="og:title" content="Élagage et Émondage Nicolet | SDG Entreprise - Experts en Arbres" />
        <meta property="og:description" content="Spécialiste en élagage et émondage d'arbres à Nicolet. Service professionnel, équipe certifiée, soumission gratuite. ☎️ 819-313-8919" />
        <meta property="og:image" content="https://sdgenterprise.ca/og-image.jpg" />
        <meta property="og:locale" content="fr_CA" />
        <meta property="og:site_name" content="SDG Entreprise - Élagage et Émondage" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Élagage et Émondage Nicolet | SDG Entreprise" />
        <meta name="twitter:description" content="Spécialiste en élagage et émondage d'arbres à Nicolet. Service professionnel. ☎️ 819-313-8919" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "SDG Entreprise - Élagage et Émondage",
            "image": "https://sdgenterprise.ca/logo.png",
            "telephone": "819-313-8919",
            "email": "info@sdgenterprise.ca",
            "description": "Spécialiste en élagage et émondage d'arbres à Nicolet. Service professionnel.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Nicolet",
              "addressRegion": "QC",
              "addressCountry": "CA"
            },
            "url": "https://sdgenterprise.ca",
            "priceRange": "$$",
            "areaServed": "Nicolet",
            "serviceType": [
              "Élagage d'arbres",
              "Émondage professionnel",
              "Taille d'arbres",
              "Abattage sécuritaire"
            ],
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
