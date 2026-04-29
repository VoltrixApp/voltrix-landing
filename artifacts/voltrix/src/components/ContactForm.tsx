import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  whatsapp: z.string().min(10, "WhatsApp inválido"),
  email: z.string().email("E-mail inválido"),
  city: z.string().min(2, "Cidade é obrigatória"),
  interest: z.string().min(1, "Selecione um interesse"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      whatsapp: "",
      email: "",
      city: "",
      interest: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem("voltrix_leads") || "[]");
    localStorage.setItem("voltrix_leads", JSON.stringify([...existing, { ...data, date: new Date().toISOString() }]));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Proposta solicitada com sucesso!");
  };

  if (isSubmitted) {
    return (
      <div className="bg-card border border-border p-8 rounded-xl text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-display uppercase tracking-wide mb-2">Recebemos seu contato!</h3>
        <p className="text-muted-foreground mb-6 max-w-sm">
          Em breve um especialista da Voltrix entrará em contato pelo WhatsApp com sua proposta personalizada.
        </p>
        <Button 
          variant="outline" 
          onClick={() => {
            form.reset();
            setIsSubmitted(false);
          }}
        >
          Enviar nova mensagem
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border p-6 md:p-8 rounded-xl shadow-xl">
      <h3 className="text-3xl font-display uppercase tracking-wide mb-6">Receba uma proposta personalizada em até 24h</h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome completo</FormLabel>
                <FormControl>
                  <Input placeholder="Seu nome" {...field} className="bg-background" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="whatsapp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>WhatsApp</FormLabel>
                  <FormControl>
                    <Input placeholder="(11) 99999-9999" {...field} className="bg-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-mail</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="seu@email.com" {...field} className="bg-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cidade / Estado</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: São Paulo, SP" {...field} className="bg-background" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="interest"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipo de interesse</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="patinete">Patinete Elétrico</SelectItem>
                      <SelectItem value="moto">Moto Elétrica</SelectItem>
                      <SelectItem value="bike">Bike para Delivery</SelectItem>
                      <SelectItem value="frota">Frota Empresarial</SelectItem>
                      <SelectItem value="indeciso">Não tenho certeza</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mensagem (Opcional)</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Conte um pouco sobre sua necessidade..." 
                    className="resize-none bg-background min-h-[100px]" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full h-14 text-lg font-bold font-display tracking-wide uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,214,10,0.4)]"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Enviando...
              </>
            ) : (
              "Quero minha proposta"
            )}
          </Button>
          
          <p className="text-xs text-center text-muted-foreground mt-4">
            Seus dados estão seguros. Não fazemos spam.
          </p>
        </form>
      </Form>
    </div>
  );
}