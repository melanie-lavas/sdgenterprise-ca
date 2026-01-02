import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { Helmet } from "react-helmet-async";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, TreePine, HelpCircle } from "lucide-react";

const faqData = [
  {
    question: "Quelle est la différence entre l'élagage et l'émondage?",
    answer: "L'élagage consiste à couper les branches d'un arbre pour contrôler sa croissance, améliorer sa forme ou éliminer les branches mortes. L'émondage est une forme d'élagage plus spécifique qui vise à retirer les branches latérales pour favoriser la croissance du tronc principal. Les deux techniques sont essentielles pour la santé et l'esthétique de vos arbres."
  },
  {
    question: "Quelle est la meilleure période pour élaguer un arbre?",
    answer: "La période idéale pour l'élagage dépend du type d'arbre. En général, la fin de l'hiver (février-mars) est recommandée car les arbres sont en dormance et les risques de maladies sont réduits. Cependant, certains arbres comme les érables doivent être élagués à l'automne pour éviter la coulée de sève. Contactez-nous pour une évaluation personnalisée."
  },
  {
    question: "À quelle fréquence faut-il élaguer un arbre?",
    answer: "La fréquence d'élagage varie selon l'espèce, l'âge et l'état de l'arbre. En règle générale, un élagage d'entretien tous les 3 à 5 ans est suffisant pour la plupart des arbres matures. Les jeunes arbres peuvent nécessiter une taille de formation annuelle pendant les premières années."
  },
  {
    question: "Pourquoi faire appel à un professionnel pour l'élagage?",
    answer: "L'élagage professionnel garantit la sécurité, la santé de l'arbre et un résultat esthétique optimal. Nos arboristes certifiés possèdent l'équipement spécialisé, les connaissances techniques et l'assurance nécessaires. Une mauvaise coupe peut endommager l'arbre de façon permanente ou causer des accidents graves."
  },
  {
    question: "Combien coûte l'élagage d'un arbre à Nicolet?",
    answer: "Le prix de l'élagage varie selon la taille de l'arbre, son accessibilité, le type de travail requis et la quantité de branches à retirer. Nous offrons des soumissions gratuites et sans engagement. Appelez-nous au 819-313-8919 pour obtenir une estimation précise adaptée à votre situation."
  },
  {
    question: "Est-ce que SDG Entreprise est assuré pour les travaux d'élagage?",
    answer: "Oui, SDG Entreprise possède toutes les assurances requises pour effectuer des travaux d'élagage en toute sécurité. Notre assurance responsabilité civile couvre tous les travaux effectués sur votre propriété, vous protégeant ainsi contre tout dommage potentiel."
  },
  {
    question: "Quels types d'arbres pouvez-vous élaguer?",
    answer: "Nous intervenons sur tous les types d'arbres : érables, chênes, frênes, bouleaux, pins, épinettes, cèdres et bien d'autres. Chaque espèce nécessite une approche spécifique que nos arboristes maîtrisent parfaitement."
  },
  {
    question: "Offrez-vous l'abattage d'arbres en plus de l'élagage?",
    answer: "Oui, nous offrons un service complet d'abattage d'arbres sécuritaire, incluant le défrichage et le dessouchage. Que votre arbre soit malade, dangereux ou simplement gênant, nous pouvons l'abattre en toute sécurité avec évacuation des débris."
  },
  {
    question: "Dans quelles villes offrez-vous vos services?",
    answer: "Nous desservons Nicolet et toute la région du Centre-du-Québec : Bécancour, Drummondville, Victoriaville, Trois-Rivières, et plus de 25 municipalités environnantes. Consultez notre page Zone desservie pour la liste complète."
  },
  {
    question: "Comment obtenir une soumission gratuite?",
    answer: "C'est simple! Appelez-nous directement au 819-313-8919 ou remplissez notre formulaire de contact en ligne. Nous vous répondrons en moins de 24 heures avec une évaluation personnalisée et un prix détaillé pour vos travaux."
  }
];

const FAQPage = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>FAQ Élagage et Émondage | Questions Fréquentes - SDG Entreprise Nicolet</title>
        <meta name="description" content="Trouvez les réponses à vos questions sur l'élagage et l'émondage d'arbres à Nicolet. Prix, périodes idéales, différences entre élagage et émondage. SDG Entreprise répond à tout!" />
        <meta name="keywords" content="FAQ élagage, questions émondage, prix élagage Nicolet, quand élaguer arbre, différence élagage émondage, arboriste Nicolet, SDG Entreprise" />
        <link rel="canonical" href="https://sdgenterprise.ca/faq" />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sdgenterprise.ca/faq" />
        <meta property="og:title" content="FAQ Élagage et Émondage | SDG Entreprise Nicolet" />
        <meta property="og:description" content="Réponses à toutes vos questions sur l'élagage et l'émondage d'arbres. Prix, périodes, conseils professionnels." />
        <meta property="og:locale" content="fr_CA" />
        
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6">
                <HelpCircle className="h-5 w-5 text-white" />
                <span className="text-sm font-bold text-white">Foire aux questions</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Questions fréquentes sur{" "}
                <span className="text-accent">l'élagage et l'émondage</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Tout ce que vous devez savoir sur l'entretien professionnel de vos arbres à Nicolet et dans le Centre-du-Québec
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqData.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border-2 border-border rounded-xl px-6 data-[state=open]:border-accent/50 transition-colors"
                >
                  <AccordionTrigger className="text-left text-lg font-semibold hover:text-accent py-6">
                    <span className="flex items-start gap-3">
                      <TreePine className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-6 pl-8">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-primary to-accent">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Vous avez d'autres questions?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Notre équipe est disponible pour répondre à toutes vos questions et vous offrir une soumission gratuite
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-lg px-8">
                <a href="tel:819-313-8919">
                  <Phone className="h-5 w-5 mr-2" />
                  819-313-8919
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                <Link to="/#contact">Demander une soumission</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingCallButton />
    </div>
  );
};

export default FAQPage;
