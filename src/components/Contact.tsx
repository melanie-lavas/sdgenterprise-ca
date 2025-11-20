import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
const contactSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis").max(100, "Le nom doit contenir moins de 100 caractères"),
  email: z.string().trim().email("Adresse email invalide").max(255, "L'email doit contenir moins de 255 caractères"),
  phone: z.string().trim().min(10, "Le numéro de téléphone est requis").max(20, "Le numéro doit contenir moins de 20 caractères"),
  service: z.string().min(1, "Veuillez sélectionner un service"),
  message: z.string().trim().min(10, "Le message doit contenir au moins 10 caractères").max(1000, "Le message doit contenir moins de 1000 caractères")
});
export const Contact = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const validatedData = contactSchema.parse(formData);
      const mailtoLink = `mailto:info@sdgenterprise.ca?subject=${encodeURIComponent(`Demande de soumission - ${validatedData.service}`)}&body=${encodeURIComponent(`Nom: ${validatedData.name}\nEmail: ${validatedData.email}\nTéléphone: ${validatedData.phone}\nService demandé: ${validatedData.service}\n\nMessage:\n${validatedData.message}`)}`;
      window.location.href = mailtoLink;
      toast({
        title: "Merci pour votre demande!",
        description: "Nous vous contacterons bientôt."
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: ""
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Erreur de validation",
          description: error.errors[0].message,
          variant: "destructive"
        });
      }
    }
  };
  return <section id="contact" className="py-24 bg-gradient-to-b from-background via-muted/50 to-background">
      <div className="container">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6 shadow-lg">
            <Phone className="h-5 w-5 text-white" />
            <span className="text-sm font-bold text-white">Contactez-nous</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Obtenez votre soumission gratuite
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-2">
            Réponse garantie en moins de 24 heures
          </p>
          <p className="text-lg font-semibold text-accent">
            Service d'urgence disponible 24/7 pour le déneigement
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          <div className="space-y-6">
            <Card className="border-2 border-accent/30 shadow-2xl">
              <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5">
                <CardTitle className="text-3xl font-black text-foreground">Nos coordonnées</CardTitle>
                <CardDescription className="text-base font-semibold">
                  Contactez-nous par le moyen de votre choix
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 pt-6">
                <a href="tel:819-313-8919" className="flex items-center gap-4 p-4 rounded-xl hover:bg-accent/10 transition-all duration-300 border-2 border-transparent hover:border-accent group">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Phone className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-lg text-foreground">Téléphone d'urgence 24/7</p>
                    <p className="text-xl font-black text-accent">819-313-8919</p>
                    <p className="text-xs text-muted-foreground">Cliquez pour appeler immédiatement</p>
                  </div>
                </a>

                <a href="mailto:info@sdgenterprise.ca" className="flex items-center gap-4 p-4 rounded-xl hover:bg-accent/10 transition-all duration-300 border-2 border-transparent hover:border-accent group">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Mail className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-lg text-foreground">Courriel</p>
                    <p className="text-lg font-bold text-accent">info@sdgenterprise.ca</p>
                    <p className="text-xs text-muted-foreground">Réponse en moins de 24h</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 border-2 border-border">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                    <MapPin className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-lg text-foreground">Zone de service</p>
                    <p className="text-lg font-bold text-foreground">Nicolet et environs</p>
                    <p className="text-xs text-muted-foreground">Centre-du-Québec</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-accent/5 border-2 border-accent/20">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center shadow-lg">
                    <Clock className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-lg text-foreground mb-3">Heures d'ouverture</p>
                    <div className="text-base text-foreground space-y-2 font-medium">
                      <p className="flex justify-between">
                        <span>Lundi au Vendredi:</span>
                        <span className="text-accent font-bold">9h00 - 17h00</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Samedi et Dimanche:</span>
                        <span className="text-muted-foreground">Fermé</span>
                      </p>
                      <div className="pt-3 mt-3 border-t-2 border-accent/20">
                        <p className="text-accent font-black text-lg flex items-center gap-2">
                          <span className="inline-block w-3 h-3 bg-accent rounded-full animate-pulse"></span>
                          Déneigement d'urgence: 24/7
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-2 border-accent/30 shadow-2xl">
            <CardHeader className="bg-gradient-to-br from-accent/5 to-primary/5">
              <CardTitle className="text-3xl font-black text-foreground">Demande de soumission gratuite</CardTitle>
              <CardDescription className="text-base font-semibold">
                Remplissez le formulaire et obtenez une réponse personnalisée en moins de 24h
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input 
                    placeholder="Votre nom *" 
                    value={formData.name} 
                    onChange={e => setFormData({ ...formData, name: e.target.value })} 
                    required 
                  />
                </div>
                <div>
                  <Input 
                    type="email" 
                    placeholder="Votre email *" 
                    value={formData.email} 
                    onChange={e => setFormData({ ...formData, email: e.target.value })} 
                    required 
                  />
                </div>
                <div>
                  <Input 
                    type="tel" 
                    placeholder="Votre téléphone *" 
                    value={formData.phone} 
                    onChange={e => setFormData({ ...formData, phone: e.target.value })} 
                    required 
                  />
                </div>
                <div>
                  <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un service *" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="deneigement">Déneigement</SelectItem>
                      <SelectItem value="gazon">Tonte de gazon</SelectItem>
                      <SelectItem value="emondage">Émondage & Élagage</SelectItem>
                      <SelectItem value="taille-haies">Taille de haies</SelectItem>
                      <SelectItem value="gouttieres">Nettoyage de gouttières</SelectItem>
                      <SelectItem value="autre">Autre service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Textarea 
                    placeholder="Décrivez votre projet en détail... *" 
                    value={formData.message} 
                    onChange={e => setFormData({ ...formData, message: e.target.value })} 
                    rows={5} 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full text-lg py-7 shadow-xl hover:shadow-2xl transition-all" size="lg">
                  <Mail className="h-5 w-5 mr-2" />
                  Envoyer ma demande de soumission gratuite
                </Button>
                <p className="text-center text-sm text-muted-foreground font-medium">
                  ✓ Sans engagement • ✓ Réponse rapide • ✓ Service professionnel
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>;
};