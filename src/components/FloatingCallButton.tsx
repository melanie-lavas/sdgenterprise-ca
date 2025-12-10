import { Phone } from "lucide-react";

export const FloatingCallButton = () => {
  return (
    <a
      href="tel:819-313-8919"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-accent text-white px-5 py-4 rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 md:hidden animate-pulse hover:animate-none"
      aria-label="Appelez maintenant"
    >
      <Phone className="h-6 w-6" />
      <span className="font-bold text-lg">Appeler</span>
    </a>
  );
};
