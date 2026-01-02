import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Facebook } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo_final_corriger.png";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src={logo} alt="SDG Entreprise" className="h-12 w-12" />
          <div className="flex flex-col">
            <span className="font-bold text-xl">SDG ENTREPRISE</span>
            <span className="text-xs text-muted-foreground">Entretien d'espaces verts</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/#services" className="text-sm font-medium hover:text-primary transition-colors">
            Services
          </Link>
          <Link to="/zone-desservie" className="text-sm font-medium hover:text-primary transition-colors">
            Zone desservie
          </Link>
          <Link to="/faq" className="text-sm font-medium hover:text-primary transition-colors">
            FAQ
          </Link>
          <Link to="/#about" className="text-sm font-medium hover:text-primary transition-colors">
            À propos
          </Link>
          <Link to="/#contact" className="text-sm font-medium hover:text-primary transition-colors">
            Contact
          </Link>
          <div className="flex items-center gap-4 ml-4">
            <a 
              href="https://www.facebook.com/profile.php?id=61579231937649" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm font-medium hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a href="tel:819-313-8919" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <Phone className="h-4 w-4" />
              <span className="hidden lg:inline">819-313-8919</span>
            </a>
            <Button asChild size="sm">
              <Link to="/#contact">Soumission Gratuite</Link>
            </Button>
          </div>
        </nav>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t">
          <nav className="container py-4 flex flex-col gap-4">
            <Link to="/#services" onClick={() => setIsOpen(false)} className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </Link>
            <Link to="/zone-desservie" onClick={() => setIsOpen(false)} className="text-sm font-medium hover:text-primary transition-colors">
              Zone desservie
            </Link>
            <Link to="/faq" onClick={() => setIsOpen(false)} className="text-sm font-medium hover:text-primary transition-colors">
              FAQ
            </Link>
            <Link to="/#about" onClick={() => setIsOpen(false)} className="text-sm font-medium hover:text-primary transition-colors">
              À propos
            </Link>
            <Link to="/#contact" onClick={() => setIsOpen(false)} className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
            <a href="tel:819-313-8919" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <Phone className="h-4 w-4" />
              819-313-8919
            </a>
            <Button asChild className="w-full">
              <Link to="/#contact" onClick={() => setIsOpen(false)}>Soumission Gratuite</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};