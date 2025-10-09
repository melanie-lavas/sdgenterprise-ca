import { Phone, Mail, Facebook, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import logo from "@/assets/logo_final.png";

export const Header = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="SDG Entreprise" className="h-16 w-16" />
          <div>
            <h1 className="text-2xl font-bold">SDG ENTREPRISE</h1>
            <p className="text-xs text-muted-foreground">Services d'entretien extérieur</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <button
            onClick={() => scrollToSection("services")}
            className="text-sm font-medium hover:text-accent transition-colors"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("apropos")}
            className="text-sm font-medium hover:text-accent transition-colors"
          >
            À propos
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-sm font-medium hover:text-accent transition-colors"
          >
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:8193138919" className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
              <Phone className="h-4 w-4" />
              819-313-8919
            </a>
            <a href="https://www.facebook.com/profile.php?id=61580286795657" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
          <Link to="/auth">
            <Button variant="outline" size="sm">
              <LogIn className="mr-2 h-4 w-4" />
              Connexion
            </Button>
          </Link>
          <Button onClick={() => scrollToSection("contact")} variant="default">
            Soumission Gratuite
          </Button>
        </div>
      </div>
    </header>
  );
};
