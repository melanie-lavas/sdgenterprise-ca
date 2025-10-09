import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Quels sont vos tarifs?",
    answer: "Nos tarifs varient selon le service et la taille du projet. Contactez-nous pour obtenir une soumission gratuite et personnalisée adaptée à vos besoins spécifiques.",
  },
  {
    question: "Offrez-vous des contrats saisonniers?",
    answer: "Oui! Nous offrons des contrats saisonniers pour l'entretien de pelouse et le déneigement. Ces contrats vous garantissent un service régulier et des tarifs préférentiels.",
  },
  {
    question: "Quelle est votre zone de service?",
    answer: "Nous desservons toute la région et les environs. Contactez-nous pour vérifier si nous couvrons votre secteur.",
  },
  {
    question: "Êtes-vous assurés?",
    answer: "Absolument! SDG Entreprise est entièrement assuré pour tous les services offerts, vous garantissant une tranquillité d'esprit totale.",
  },
  {
    question: "Combien de temps à l'avance dois-je réserver?",
    answer: "Pour les services réguliers, nous recommandons de réserver au moins 1 semaine à l'avance. Pour les urgences, nous offrons un service d'appel d'urgence 24/7.",
  },
  {
    question: "Que se passe-t-il en cas de mauvais temps?",
    answer: "Nous surveillons constamment les conditions météorologiques. Selon le service, nous ajustons notre horaire pour garantir un travail de qualité et votre sécurité.",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
            <HelpCircle className="h-8 w-8 text-accent" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Questions Fréquentes</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tout ce que vous devez savoir sur nos services
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border-2 rounded-lg px-6 hover:border-accent/50 transition-colors"
              >
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
