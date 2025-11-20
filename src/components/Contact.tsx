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
  return <section id="contact" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Contactez-nous</h2>
          <p className="text-xl text-muted-foreground">
            Obtenez votre soumission gratuite dès aujourd'hui
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informations de contact</CardTitle>
                <CardDescription>Nous sommes là pour vous aider</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <a href="tel:819-313-8919" className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Téléphone</p>
                    <p className="text-sm text-muted-foreground">819-313-8919</p>
                  </div>
                </a>

                <a href="mailto:info@sdgenterprise.ca" className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Courriel</p>
                    <p className="text-sm text-muted-foreground">info@sdgenterprise.ca</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Adresse</p>
                    <p className="text-sm text-muted-foreground">Nicolet, QC, Canada</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium mb-2">Horaires</p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>Lun - Ven: 9h00 - 17h00</p>
                      <p>Sam - Dim: Fermé</p>
                      <p className="text-accent font-medium mt-2">Déneigement: 24/7</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Demande de soumission</CardTitle>
              <CardDescription>Remplissez le formulaire et nous vous contacterons rapidement</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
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
                <Button type="submit" className="w-full" size="lg">
                  Envoyer ma demande
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>;
};