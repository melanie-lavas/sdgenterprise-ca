import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const faqCategories = [
  {
    category: "Services généraux",
    questions: [
      {
        question: "Quels services offrez-vous?",
        answer: "Nous offrons une gamme complète de services d'entretien extérieur: tonte de gazon et entretien de pelouse, déneigement résidentiel et commercial 24/7, émondage et élagage d'arbres, taille de haies et arbustes, nettoyage et réparation de gouttières. Nous desservons les secteurs résidentiels et commerciaux."
      },
      {
        question: "Quels sont vos tarifs?",
        answer: "Nos tarifs varient selon le service demandé, la superficie du terrain, la complexité du travail et la fréquence d'intervention. Nous offrons des soumissions gratuites et sans engagement. Contactez-nous par téléphone au 819-313-8919 ou par courriel à info@sdgenterprise.ca pour obtenir un devis personnalisé."
      },
      {
        question: "Quelle est votre zone de service?",
        answer: "Nous desservons Nicolet et les environs dans la région du Centre-du-Québec. Pour vérifier si nous couvrons votre secteur spécifique, n'hésitez pas à nous contacter. Nous sommes toujours ouverts à étendre notre zone de service pour nos clients."
      },
      {
        question: "Êtes-vous assurés et certifiés?",
        answer: "Absolument! SDG Entreprise possède toutes les assurances responsabilité civile nécessaires pour tous les services offerts. Nos arboristes sont formés et certifiés. Vous bénéficiez d'une tranquillité d'esprit totale en nous choisissant."
      }
    ]
  },
  {
    category: "Contrats et réservations",
    questions: [
      {
        question: "Offrez-vous des contrats saisonniers?",
        answer: "Oui! Nous offrons des contrats saisonniers avantageux pour l'entretien de pelouse (mai à octobre) et le déneigement (novembre à avril). Ces contrats vous garantissent un service régulier, des tarifs préférentiels et une priorité d'intervention. Les contrats incluent généralement des visites hebdomadaires ou selon les besoins."
      },
      {
        question: "Combien de temps à l'avance dois-je réserver?",
        answer: "Pour les services réguliers et les contrats saisonniers, nous recommandons de réserver au moins 1 à 2 semaines à l'avance, surtout en haute saison. Pour les services ponctuels, contactez-nous et nous ferons notre possible pour vous accommoder rapidement. Pour les urgences (déneigement, arbre dangereux), nous offrons un service d'appel d'urgence disponible 24/7."
      },
      {
        question: "Puis-je annuler ou reporter un rendez-vous?",
        answer: "Oui, nous comprenons que les imprévus arrivent. Veuillez nous aviser au moins 24 heures à l'avance pour annuler ou reporter un rendez-vous sans frais. Les annulations de dernière minute peuvent entraîner des frais selon les circonstances. Contactez-nous dès que possible."
      },
      {
        question: "Comment puis-je payer?",
        answer: "Nous acceptons plusieurs modes de paiement pour votre convenance: argent comptant, chèque, virement Interac et cartes de crédit. Le paiement est généralement dû à la fin du service ou selon les termes du contrat saisonnier. Nous envoyons des factures détaillées par courriel."
      }
    ]
  },
  {
    category: "Services spécifiques",
    questions: [
      {
        question: "À quelle fréquence devrait-on tondre le gazon?",
        answer: "Pour un gazon en santé, nous recommandons une tonte hebdomadaire durant la saison de croissance active (mai à septembre). Au printemps et à l'automne, une tonte aux 10-14 jours peut suffire. La fréquence dépend aussi des conditions météo et du type de gazon. Nos contrats saisonniers incluent un horaire adapté."
      },
      {
        question: "Quand est le meilleur moment pour l'émondage?",
        answer: "Le meilleur moment pour l'émondage varie selon les essences d'arbres. En général: fin d'hiver/début de printemps (mars-avril) pour les feuillus, été pour les conifères, et automne pour les arbres fruitiers. Nous évitons l'émondage lors de la montée de sève. Contactez-nous pour une évaluation personnalisée selon vos arbres."
      },
      {
        question: "Comment fonctionne votre service de déneigement 24/7?",
        answer: "Notre service de déneigement est disponible 24 heures sur 24, 7 jours sur 7 durant la saison hivernale. Nous intervenons automatiquement selon les accumulations prévues dans votre contrat (généralement 5-7 cm). Pour les appels d'urgence hors contrat, composez le 819-313-8919. Nous priorisons toujours la sécurité et l'accessibilité."
      },
      {
        question: "Offrez-vous le déchaumage et l'aération de pelouse?",
        answer: "Oui! Le déchaumage (printemps ou automne) et l'aération (idéalement à l'automne) sont essentiels pour un gazon en santé. Ces services améliorent l'absorption d'eau et de nutriments. Nous recommandons l'aération annuelle et le déchaumage au besoin selon l'épaisseur du chaume. Contactez-nous pour une évaluation gratuite."
      },
      {
        question: "Réparez-vous les gouttières ou seulement le nettoyage?",
        answer: "Nous offrons un service complet: nettoyage, inspection, réparations mineures et installation de protecteurs de gouttières. Si des réparations majeures ou un remplacement complet sont nécessaires, nous vous en informerons et pourrons vous référer à des spécialistes ou effectuer les travaux selon leur complexité."
      }
    ]
  },
  {
    category: "Conditions et sécurité",
    questions: [
      {
        question: "Que se passe-t-il en cas de mauvais temps?",
        answer: "Pour la tonte de gazon et les services d'entretien, nous reportons si le terrain est trop humide ou en cas de pluie importante pour éviter d'endommager votre pelouse. Pour le déneigement, nous intervenons peu importe les conditions! Nous vous contactons toujours si un service doit être reporté et replanifions dans les meilleurs délais."
      },
      {
        question: "Dois-je être présent lors du service?",
        answer: "Non, votre présence n'est pas nécessaire dans la plupart des cas. Pour les services réguliers comme la tonte ou le déneigement, nous travaillons de façon autonome. Pour les services plus complexes (émondage majeur, première visite), nous préférons une brève rencontre pour bien comprendre vos besoins. Nous vous contactons toujours une fois le travail terminé."
      },
      {
        question: "Que dois-je faire pour préparer mon terrain?",
        answer: "Pour la tonte: retirez les jouets, outils et obstacles du terrain. Pour l'émondage: assurez un accès dégagé aux arbres. Pour le déneigement: stationnez les véhicules ailleurs si possible. Nous nous occupons du reste! Si des préparations spécifiques sont nécessaires, nous vous en informerons lors de la soumission."
      },
      {
        question: "Que faites-vous avec les résidus et déchets?",
        answer: "Nous ramassons et disposons de tous les résidus de façon écologique et conforme aux réglementations municipales. Pour le gazon, nous laissons généralement les rognures sur place (herbicyclage) sauf demande contraire. Pour l'émondage, nous évacuons toutes les branches et débris. Votre terrain est toujours impeccable après notre passage!"
      }
    ]
  },
  {
    category: "Urgences et situations spéciales",
    questions: [
      {
        question: "Que faire en cas d'arbre dangereux ou de branche cassée?",
        answer: "Contactez-nous immédiatement au 819-313-8919. Nous offrons un service d'urgence pour les situations dangereuses: branches cassées menaçant votre maison, arbres endommagés par une tempête, risques de chute. Nous intervenons rapidement pour sécuriser votre propriété. En attendant notre arrivée, maintenez une distance sécuritaire."
      },
      {
        question: "Puis-je vous appeler pour une urgence de déneigement?",
        answer: "Absolument! Notre service de déneigement d'urgence est disponible 24/7 durant l'hiver. Appelez le 819-313-8919 en tout temps. Nous priorisons les urgences: accès bloqués pour raisons médicales, impossibilité de sortir le véhicule pour le travail, accumulations dangereuses. Nous intervenons dans les plus brefs délais."
      },
      {
        question: "Offrez-vous des services pour événements spéciaux?",
        answer: "Oui! Nous pouvons préparer votre terrain pour des événements spéciaux: mariages, fêtes de famille, événements corporatifs. Contactez-nous à l'avance pour un entretien intensif, tonte spéciale, ou embellissement paysager temporaire. Nous voulons que votre propriété soit à son meilleur pour votre grand jour!"
      }
    ]
  }
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-muted/40 via-background to-muted/20">
      <div className="container">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6 shadow-lg">
            <HelpCircle className="h-5 w-5 text-white" />
            <span className="text-sm font-bold text-white">Questions Fréquentes</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Toutes vos réponses en un clic
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-2">
            Tout ce que vous devez savoir sur nos services d'entretien extérieur
          </p>
          <p className="text-lg font-semibold text-accent">
            Plus de 20 questions répondues pour vous guider
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-16">
          {faqCategories.map((category, catIndex) => (
            <div key={catIndex} className="bg-card/50 rounded-3xl p-8 border-2 border-border shadow-lg">
              <h3 className="text-3xl font-black mb-8 flex items-center gap-4 text-foreground">
                <div className="w-12 h-2 bg-gradient-to-r from-primary to-accent rounded-full" />
                {category.category}
                <span className="text-sm font-semibold bg-accent/20 text-accent px-3 py-1 rounded-full ml-auto">
                  {category.questions.length} questions
                </span>
              </h3>
              
              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${catIndex}-${index}`}
                    className="bg-background border-2 border-border rounded-2xl px-8 hover:border-accent transition-all duration-300 hover:shadow-xl data-[state=open]:border-accent data-[state=open]:bg-accent/5"
                  >
                    <AccordionTrigger className="text-lg font-bold hover:no-underline py-6 text-left text-foreground hover:text-accent transition-colors">
                      <span className="flex items-start gap-3">
                        <span className="text-accent font-black min-w-[24px]">Q{index + 1}.</span>
                        <span>{faq.question}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-foreground leading-relaxed pb-6 pt-2 text-base border-t border-border/50 mt-2">
                      <div className="pl-9">
                        <span className="font-semibold text-accent">Réponse: </span>
                        {faq.answer}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-12 max-w-4xl mx-auto border-2 border-accent/30 shadow-2xl">
            <HelpCircle className="h-16 w-16 text-accent mx-auto mb-6 drop-shadow-lg" />
            <h3 className="text-3xl font-black mb-4 text-foreground">Vous n'avez pas trouvé votre réponse?</h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Notre équipe d'experts est disponible pour répondre à toutes vos questions personnalisées. 
              Contactez-nous dès maintenant pour une assistance rapide et professionnelle!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6 shadow-xl" asChild>
                <a href="tel:819-313-8919" className="gap-3">
                  <Phone className="h-5 w-5" />
                  819-313-8919
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 shadow-xl" asChild>
                <Link to="/#contact" className="gap-3">
                  <Mail className="h-5 w-5" />
                  Formulaire de contact
                </Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6 font-medium">
              Réponse garantie en moins de 24h • Service disponible 7j/7
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
