import logo from "@/assets/logo_final_corriger.png";
export const About = () => {
  return <section id="apropos" className="py-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src={logo} alt="SDG Entreprise Logo" className="w-48 mx-auto" />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-bold">À propos de SDG Entreprise</h2>
            <p className="text-lg text-muted-foreground">
              <strong>SDG</strong> est une entreprise polyvalente qui regroupe plusieurs branches de services 
              complémentaires afin de répondre aux besoins variés de nos clients. De l'entretien de pelouse 
              avec SDG Gazon, à l'élagage et la taille de haies, en passant par le déneigement et les 
              solutions liées à la toiture, nous offrons une expertise complète pour assurer la beauté, 
              la sécurité et la durabilité de vos espaces extérieurs.
            </p>
            
            

            <p className="text-muted-foreground">
              Grâce à une équipe engagée et passionnée, <strong>SDG</strong> s'efforce d'offrir des solutions 
              professionnelles, rapides et adaptées, tout en bâtissant des relations de confiance à long terme 
              avec sa clientèle.
            </p>
          </div>
        </div>
      </div>
    </section>;
};