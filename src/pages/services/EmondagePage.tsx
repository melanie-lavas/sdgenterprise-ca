import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Phone, Shield, TreePine, AlertTriangle, Leaf, BadgeCheck, Facebook } from "lucide-react";
import emondageImage from "@/assets/service-emondage.jpg";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const EmondagePage = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Émondage et Élagage d'Arbres Nicolet | SDG Services Professionnels</title>
        <meta name="description" content="Service professionnel d'émondage et élagage d'arbres à Nicolet. Abattage sécuritaire, défrichage, élagage d'entretien. Arboristes certifiés et assurés. Soumission gratuite 24h. ☎️ 819-313-8919" />
        <meta name="keywords" content="émondage Nicolet, élagage arbres Nicolet, abattage arbres, arboriste Nicolet, défrichage terrain, élagage professionnel, émondeur certifié, taille arbres Nicolet, déssouchage, haubanage arbres, service arboriculture" />
        <link rel="canonical" href="https://sdgenterprise.ca/services/emondage" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca/services/emondage" />
        <meta property="og:title" content="Émondage et Élagage d'Arbres Nicolet | SDG" />
        <meta property="og:description" content="Service professionnel d'émondage et élagage à Nicolet. Arboristes certifiés. Soumission gratuite!" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Émondage et Élagage d'Arbres",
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
            "description": "Service professionnel d'émondage, élagage et abattage d'arbres à Nicolet par arboristes certifiés"
          })}
        </script>
      </Helmet>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={emondageImage} 
              alt="Service d'émondage et élagage professionnel SDG" 
              className="w-full h-full object-cover scale-105 animate-in fade-in duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-background" />
          </div>
          <div className="container relative z-10 text-white text-center">
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-accent/30">
              <TreePine className="h-5 w-5 text-accent" />
              <span className="text-sm font-semibold text-accent">Service Certifié & Assuré</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-in slide-in-from-bottom duration-700">
              SDG Émondage & Élagage
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 animate-in slide-in-from-bottom duration-700 delay-100">
              Experts en abattage d'arbres, élagage professionnel et émondage sécuritaire
            </p>
            <div className="flex flex-wrap gap-4 justify-center animate-in slide-in-from-bottom duration-700 delay-200">
              <Button size="lg" className="shadow-lg" asChild>
                <Link to="/#contact">Soumission Gratuite</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20" asChild>
                <a href="tel:819-313-8919">
                  <Phone className="mr-2 h-5 w-5" />
                  819-313-8919
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20" asChild>
                <a href="https://www.facebook.com/profile.php?id=61580286795657" target="_blank" rel="noopener noreferrer">
                  <Facebook className="mr-2 h-5 w-5" />
                  Facebook
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-20 bg-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                <div>
                  <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-4">
                    <Leaf className="h-4 w-4 text-accent" />
                    <span className="text-sm font-semibold text-accent">Arboriculture Professionnelle</span>
                  </div>
                  <h2 className="text-4xl font-bold mb-6">Sécurité et expertise arboricole</h2>
                  <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                    L'émondage et l'élagage d'arbres sont des opérations délicates qui requièrent expertise et équipement professionnel. Notre équipe certifiée intervient en toute sécurité pour l'abattage d'arbres dangereux, le défrichage de terrains et l'élagage d'entretien.
                  </p>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Que ce soit pour éliminer des branches mortes menaçantes, abattre un arbre dangereux ou défricher un terrain, nous garantissons un travail sécuritaire et professionnel.
                  </p>
                </div>

                <Card className="border-accent/20">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-bold text-accent mb-2">100%</div>
                    <p className="text-sm text-muted-foreground">Satisfaction client</p>
                  </CardContent>
                </Card>

                <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
                  <div className="flex items-start gap-3">
                    <Shield className="h-6 w-6 text-accent shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg mb-2">Protection Complète</h4>
                      <p className="text-muted-foreground">
                        Entièrement assurés et certifiés pour tous travaux en hauteur. Votre sécurité et celle de votre propriété sont nos priorités.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="border-2 border-accent/20 shadow-lg">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <TreePine className="h-6 w-6 text-accent" />
                      Nos Services Arboricoles
                    </h3>
                    <ul className="space-y-4">
                      {[
                        { title: "Abattage d'arbres dangereux", desc: "Élimination sécuritaire d'arbres à risque" },
                        { title: "Élagage d'entretien et sécuritaire", desc: "Taille professionnelle pour santé des arbres" },
                        { title: "Émondage professionnel", desc: "Coupe experte des branches" },
                        { title: "Rabattage", desc: "Réduction contrôlée de la hauteur et du volume des arbres" },
                        { title: "Défrichage de terrains", desc: "Nettoyage complet de votre terrain" },
                        { title: "Déssouchage", desc: "Enlèvement de souches et racines" },
                        { title: "Haubanage d'arbres", desc: "Soutien et stabilisation" },
                        { title: "Diagnostic de santé", desc: "Évaluation par arboriste certifié" },
                        { title: "Nettoyage complet", desc: "Disposition de tous les débris" }
                      ].map((service) => (
                        <li key={service.title} className="group">
                          <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/5 transition-colors">
                            <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                            <div>
                              <div className="font-semibold group-hover:text-accent transition-colors">
                                {service.title}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {service.desc}
                              </div>
                            </div>
                          </div>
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
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Pourquoi choisir SDG Émondage ?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                L'excellence et la sécurité au cœur de chaque intervention
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-accent/50 transition-all hover:shadow-xl group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <Shield className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Sécurité Garantie</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Équipe certifiée et entièrement assurée pour tous travaux en hauteur. Respect des normes de sécurité les plus strictes.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 hover:border-accent/50 transition-all hover:shadow-xl group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <AlertTriangle className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Équipement Spécialisé</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Machinerie moderne et équipement de sécurité professionnel. Intervention rapide et efficace pour tous travaux.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 hover:border-accent/50 transition-all hover:shadow-xl group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <BadgeCheck className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Expertise Reconnue</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Arboristes expérimentés et qualifiés pour évaluer et intervenir sur vos arbres avec professionnalisme.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent/95 to-accent/90" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          </div>
          <div className="container relative z-10">
            <div className="max-w-4xl mx-auto text-center text-accent-foreground">
              <TreePine className="h-16 w-16 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Besoin d'un service d'émondage ?
              </h2>
              <p className="text-xl md:text-2xl mb-10 opacity-90">
                Contactez nos experts pour une évaluation gratuite de vos arbres. Intervention rapide et professionnelle garantie.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" variant="secondary" className="shadow-xl text-lg px-8" asChild>
                  <Link to="/#contact">Demander une soumission gratuite</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-accent-foreground/30 text-accent-foreground hover:bg-white/20 shadow-xl text-lg px-8" asChild>
                  <a href="tel:819-313-8919">
                    <Phone className="mr-2 h-5 w-5" />
                    819-313-8919
                  </a>
                </Button>
              </div>
              <p className="mt-8 text-sm opacity-75">
                ⚡ Urgences disponibles • 📱 Réponse rapide • ✓ Soumission gratuite
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EmondagePage;
