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
        <title>Tonte de Pelouse & Élagage Nicolet | SDG Entreprise - Entretien Paysager</title>
        <meta name="description" content="Service de tonte de pelouse, élagage, émondage et taille de haies à Nicolet. Entretien paysager professionnel, contrats saisonniers disponibles. Équipe certifiée. ☎️ 819-313-8919 Soumission gratuite!" />
        <meta name="keywords" content="tonte de pelouse Nicolet, tonte gazon Nicolet, élagage Nicolet, émondage Nicolet, taille de haies Nicolet, entretien paysager Nicolet, entretien pelouse, coupe gazon, paysagiste Nicolet, service pelouse, élagage arbres, émondage arbres, taille arbres, abattage arbres, SDG Entreprise, Centre-du-Québec" />
        <link rel="canonical" href="https://sdgenterprise.ca" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca" />
        <meta property="og:title" content="Tonte de Pelouse & Élagage Nicolet | SDG Entreprise" />
        <meta property="og:description" content="Service de tonte de pelouse, élagage, émondage et taille de haies à Nicolet. Soumission gratuite! ☎️ 819-313-8919" />
        <meta property="og:image" content="https://sdgenterprise.ca/og-image.jpg" />
        <meta property="og:locale" content="fr_CA" />
        <meta property="og:site_name" content="SDG Entreprise - Entretien Paysager" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tonte de Pelouse & Élagage Nicolet | SDG Entreprise" />
        <meta name="twitter:description" content="Service de tonte de pelouse, élagage, émondage et taille de haies à Nicolet. ☎️ 819-313-8919" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "SDG Entreprise - Entretien Paysager",
            "image": "https://sdgenterprise.ca/logo.png",
            "telephone": "819-313-8919",
            "email": "info@sdgenterprise.ca",
            "description": "Service de tonte de pelouse, élagage, émondage et taille de haies à Nicolet. Entretien paysager professionnel.",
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
              "Tonte de pelouse",
              "Tonte de gazon",
              "Élagage d'arbres",
              "Émondage professionnel",
              "Taille de haies",
              "Entretien paysager",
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
