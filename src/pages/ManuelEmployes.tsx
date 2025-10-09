import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sprout, Snowflake, Scissors, TreePine, Home, AlertTriangle, CheckCircle2, Wrench, BookOpen } from "lucide-react";

const services = [
  {
    id: "gazon",
    icon: Sprout,
    title: "SDG Gazon",
    description: "Service professionnel de tonte et entretien de pelouse",
    equipment: [
      "Tondeuse commerciale (21-36 pouces)",
      "Coupe-bordures à essence",
      "Souffleur à feuilles",
      "Râteau",
      "Sacs de collecte",
      "Carburant et huile 2 temps",
      "Outils d'affûtage"
    ],
    procedures: [
      "Inspecter le terrain avant de commencer (obstacles, déchets, fils)",
      "Vérifier le niveau d'huile et d'essence de l'équipement",
      "Ajuster la hauteur de coupe selon la saison (3-4 pouces recommandé)",
      "Tondre en alternant les motifs pour éviter le compactage",
      "Couper les bordures et finitions avec le coupe-bordures",
      "Souffler les débris des surfaces pavées",
      "Ramasser les déchets si requis par le contrat",
      "Nettoyer l'équipement après utilisation"
    ],
    safety: [
      "Porter des lunettes de protection et protection auditive",
      "Porter des bottes à bout d'acier",
      "Ne jamais contourner les dispositifs de sécurité",
      "Vérifier qu'aucune personne ne se trouve dans la zone de travail",
      "Arrêter l'équipement lors du ravitaillement"
    ],
    tips: [
      "Tondre tôt le matin ou en fin de journée pour éviter la chaleur",
      "Ne pas tondre une pelouse mouillée",
      "Affûter les lames régulièrement pour une coupe nette",
      "Alterner le sens de coupe chaque semaine"
    ]
  },
  {
    id: "deneigement",
    icon: Snowflake,
    title: "SDG Déneigement",
    description: "Service de déneigement résidentiel et commercial",
    equipment: [
      "Souffleuse à neige (deux étages recommandé)",
      "Pelles de déneigement",
      "Pics à glace",
      "Sel/calcium déglaçant",
      "Épandeur manuel",
      "Balais à neige",
      "Vêtements chauds et imperméables",
      "Lampe frontale pour travail de nuit"
    ],
    procedures: [
      "Vérifier les prévisions météo et planifier les routes",
      "Inspecter et préparer l'équipement avant la tempête",
      "Commencer par les contrats prioritaires (commerciaux, urgences)",
      "Dégager les entrées en poussant la neige sur les côtés",
      "Élargir les passages selon l'accumulation",
      "Dégager les trottoirs et escaliers",
      "Appliquer le déglaçant sur les surfaces glacées",
      "Documenter avec photos avant/après si nécessaire",
      "Nettoyer l'équipement et faire le plein après chaque tempête"
    ],
    safety: [
      "Porter des vêtements chauds en couches",
      "Porter des bottes antidérapantes",
      "Rester hydraté même par temps froid",
      "Faire des pauses régulières pour éviter l'hypothermie",
      "Être visible avec vêtements réfléchissants",
      "Attention aux fils électriques cachés sous la neige",
      "Ne jamais déneiger seul lors de tempêtes importantes"
    ],
    tips: [
      "Commencer à déneiger dès 5-7 cm pour faciliter le travail",
      "Appliquer le sel avant la tempête si possible",
      "Tenir compte du vent lors du soufflage",
      "Marquer les obstacles avec des bâtons avant l'hiver"
    ]
  },
  {
    id: "taille-haies",
    icon: Scissors,
    title: "SDG Taille Haies",
    description: "Service professionnel de taille et entretien de haies",
    equipment: [
      "Taille-haie électrique ou à essence",
      "Cisailles manuelles",
      "Échelle stable",
      "Bâche de ramassage",
      "Râteau à feuilles",
      "Sacs de déchets verts",
      "Cordeau et niveau pour alignement",
      "Gants de protection épais"
    ],
    procedures: [
      "Évaluer la haie et déterminer la forme désirée",
      "Installer des cordeaux guides pour coupes droites",
      "Commencer par les côtés, de bas en haut",
      "Tailler le dessus en dernier",
      "Maintenir une base plus large que le sommet",
      "Ramasser les branches au fur et à mesure",
      "Faire une inspection finale pour les retouches",
      "Nettoyer soigneusement le site",
      "Disposer des résidus conformément aux règlements"
    ],
    safety: [
      "Porter lunettes, gants épais et protection auditive",
      "Vérifier la stabilité de l'échelle",
      "Ne jamais utiliser d'équipement électrique par temps humide",
      "Garder les mains éloignées des lames",
      "Débrancher l'équipement lors des pauses",
      "Inspecter le matériel avant chaque utilisation"
    ],
    tips: [
      "Tailler les haies de cèdres au printemps et mi-été",
      "Ne jamais couper plus de 1/3 de la croissance annuelle",
      "Tailler légèrement en angle pour favoriser drainage",
      "Affûter les lames régulièrement pour coupes nettes"
    ]
  },
  {
    id: "emondage",
    icon: TreePine,
    title: "SDG Émondage & Élagage",
    description: "Service d'abattage, élagage et entretien d'arbres",
    equipment: [
      "Scie à chaîne professionnelle",
      "Harnais et cordes d'escalade",
      "Casque avec visière et protection auditive",
      "Gants anti-coupure",
      "Bottes avec protection",
      "Coins d'abattage",
      "Hache et coin fendeuse",
      "Déchiqueteuse à branches",
      "Camion avec remorque"
    ],
    procedures: [
      "ÉVALUATION: Inspecter l'arbre, dangers potentiels, fils électriques",
      "PLANIFICATION: Déterminer la zone de chute et le plan d'évacuation",
      "SÉCURISATION: Établir un périmètre de sécurité (2x hauteur arbre)",
      "PRÉPARATION: Nettoyer la base, préparer la voie d'évacuation",
      "COUPE D'ENTAILLE: Faire l'entaille directionnelle (1/3 diamètre)",
      "COUPE D'ABATTAGE: Effectuer la coupe par l'arrière, laisser charnière",
      "DÉBITAGE: Couper le tronc en sections gérables",
      "NETTOYAGE: Déchiqueter branches, empiler/évacuer bois",
      "ESSOUCHAGE: Si requis, utiliser rogneuse ou excavation"
    ],
    safety: [
      "CRITIQUE: Toujours travailler en équipe de 2 minimum",
      "Porter équipement de protection complet (EPI)",
      "Vérifier présence de fils électriques - appeler Hydro-Québec si doute",
      "Établir communication claire avec signaux manuels",
      "Ne jamais se tenir derrière un arbre en cours d'abattage",
      "Maintenir zone d'évacuation dégagée en tout temps",
      "Affûter et entretenir la scie à chaîne quotidiennement",
      "Arrêter en cas de vents forts ou conditions dangereuses"
    ],
    tips: [
      "Abattre tôt le matin quand le bois est moins flexible",
      "Vérifier météo - éviter jours venteux",
      "Documenter avec photos les situations complexes",
      "Pour gros arbres, envisager abattage par sections",
      "Prévoir espace suffisant pour équipement et débris"
    ]
  },
  {
    id: "gouttieres",
    icon: Home,
    title: "SDG Gouttières Experts",
    description: "Nettoyage, réparation et installation de gouttières",
    equipment: [
      "Échelles extensibles sécuritaires",
      "Harnais de sécurité pour toitures",
      "Gants épais imperméables",
      "Grattoirs et brosses",
      "Tuyau d'arrosage avec jet",
      "Sacs de collecte robustes",
      "Mastic et scellant pour réparations",
      "Supports et crochets de rechange",
      "Perceuse et vis inoxydables"
    ],
    procedures: [
      "INSPECTION: Examiner l'état général des gouttières depuis sol",
      "SÉCURISATION: Installer échelle de façon stable, utiliser harnais si nécessaire",
      "NETTOYAGE MANUEL: Retirer débris, feuilles et saletés à la main",
      "RINÇAGE: Arroser avec tuyau pour vérifier écoulement",
      "VÉRIFICATION DESCENTES: S'assurer que les descentes ne sont pas obstruées",
      "INSPECTION DÉTAILLÉE: Vérifier fuites, rouille, supports détachés",
      "RÉPARATIONS: Resserrer supports, colmater fuites, remplacer sections",
      "AJUSTEMENTS: Vérifier pente pour drainage optimal",
      "NETTOYAGE FINAL: Nettoyer débris au sol, documenter travail"
    ],
    safety: [
      "CRUCIAL: Inspection échelle avant chaque utilisation",
      "Toujours avoir 3 points de contact sur l'échelle",
      "Utiliser harnais pour travail en hauteur prolongé",
      "Ne jamais travailler seul en hauteur",
      "Éviter de travailler par temps venteux ou pluvieux",
      "Porter gants - débris peuvent causer coupures/infections",
      "Attention aux guêpes et nids d'oiseaux",
      "Ne pas se pencher latéralement - repositionner l'échelle"
    ],
    tips: [
      "Nettoyer gouttières 2 fois/an minimum (printemps et automne)",
      "Installer protège-gouttières pour réduire entretien",
      "Vérifier après grosses tempêtes",
      "Photographier problèmes pour documentation client",
      "Recommander extensions de descentes si érosion près fondation"
    ]
  }
];

export default function ManuelEmployes() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold">Manuel des Employés SDG</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Fiches techniques et procédures pour chaque service
          </p>
        </div>

        <Tabs defaultValue="gazon" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <TabsTrigger key={service.id} value={service.id} className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{service.title.replace('SDG ', '')}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {services.map((service) => {
            const Icon = service.icon;
            return (
              <TabsContent key={service.id} value={service.id} className="space-y-6">
                {/* En-tête du service */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl">{service.title}</CardTitle>
                        <CardDescription className="text-base mt-2">
                          {service.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Équipement requis */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Wrench className="h-5 w-5" />
                        Équipement Requis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {service.equipment.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Consignes de sécurité */}
                  <Card className="border-destructive/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-destructive">
                        <AlertTriangle className="h-5 w-5" />
                        Consignes de Sécurité
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {service.safety.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Procédures */}
                <Card>
                  <CardHeader>
                    <CardTitle>Procédures Étape par Étape</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-3">
                      {service.procedures.map((step, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="flex-shrink-0 w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                            {idx + 1}
                          </span>
                          <span className="text-sm pt-1">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>

                {/* Trucs et astuces */}
                <Card className="border-accent">
                  <CardHeader>
                    <CardTitle className="text-accent">Trucs & Astuces</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                          <span className="text-sm">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </div>
  );
}
