import { Button } from "@/components/ui/button";
import logo from "@/assets/logo_final_corriger.png";
export const Header = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        

        <nav className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollToSection("services")} className="text-sm font-medium hover:text-accent transition-colors">
            Services
          </button>
          <button onClick={() => scrollToSection("apropos")} className="text-sm font-medium hover:text-accent transition-colors">
            À propos
          </button>
          <button onClick={() => scrollToSection("contact")} className="text-sm font-medium hover:text-accent transition-colors">
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            <a href="https://www.facebook.com/profile.php?id=61580286795657" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
              
            </a>
          </div>
          <Button onClick={() => scrollToSection("contact")} variant="default">
            Soumission Gratuite
          </Button>
        </div>
      </div>
    </header>;
};