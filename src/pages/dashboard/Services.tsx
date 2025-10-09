import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, CheckCircle } from "lucide-react";

type Service = {
  id: string;
  title: string;
  description: string | null;
  scheduled_date: string | null;
  completed_date: string | null;
  status: "pending" | "in_progress" | "completed" | "cancelled";
  customers: {
    name: string;
  };
};

const statusColors = {
  pending: "bg-yellow-500",
  in_progress: "bg-blue-500",
  completed: "bg-green-500",
  cancelled: "bg-red-500",
};

const statusLabels = {
  pending: "En attente",
  in_progress: "En cours",
  completed: "Terminé",
  cancelled: "Annulé",
};

const Services = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
    fetchServices();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
    }
  };

  const fetchServices = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("services")
      .select(`
        *,
        customers (name)
      `)
      .order("scheduled_date", { ascending: true });

    if (error) {
      toast({
        title: "Erreur",
        description: "Impossible de charger les services",
        variant: "destructive",
      });
    } else {
      setServices(data || []);
    }
    setLoading(false);
  };

  const handleMarkComplete = async (serviceId: string) => {
    const { error } = await supabase
      .from("services")
      .update({
        status: "completed",
        completed_date: new Date().toISOString().split("T")[0],
      })
      .eq("id", serviceId);

    if (error) {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Service complété",
        description: "Le service a été marqué comme terminé",
      });
      fetchServices();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Link to="/dashboard">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour au tableau de bord
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Services</h1>
          <p className="text-muted-foreground">Suivez les services à effectuer</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Liste des services</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Chargement...</p>
            ) : services.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Aucun service pour le moment
              </p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Date prévue</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {services.map((service) => (
                    <TableRow key={service.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{service.title}</p>
                          {service.description && (
                            <p className="text-sm text-muted-foreground">
                              {service.description}
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{service.customers.name}</TableCell>
                      <TableCell>
                        {service.scheduled_date
                          ? new Date(service.scheduled_date).toLocaleDateString("fr-CA")
                          : "-"}
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[service.status]}>
                          {statusLabels[service.status]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {service.status !== "completed" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleMarkComplete(service.id)}
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Marquer terminé
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Services;
