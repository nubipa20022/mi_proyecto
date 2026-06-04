import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { UserPlus } from "lucide-react";

export function RegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    acceptTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.acceptTerms) {
      toast.error("Debes aceptar los términos y condiciones");
      return;
    }

    setIsSubmitting(true);
    
    // Simular envío del formulario
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success("¡Registro exitoso! Revisa tu email para confirmar tu asistencia.");
    
    // Limpiar formulario
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      acceptTerms: false
    });
    
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="registro" className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 lg:order-1">
            <div className="mb-8">
              <h2 className="mb-4">Asegura Tu Lugar</h2>
              <p className="text-xl text-slate-600">
                Completa el formulario y únete a cientos de personas que están transformando su futuro financiero.
              </p>
            </div>
            
            <Card className="shadow-xl border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="w-6 h-6 text-[#7D34F5]" />
                  Formulario de Registro
                </CardTitle>
                <CardDescription>
                  Los cupos son limitados. ¡Regístrate ahora!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Nombre *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        type="text"
                        placeholder="Juan"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Apellido *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        type="text"
                        placeholder="Pérez"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+34 600 000 000"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="flex items-start gap-3 py-2">
                    <Checkbox
                      id="terms"
                      checked={formData.acceptTerms}
                      onCheckedChange={(checked) => 
                        setFormData({ ...formData, acceptTerms: checked as boolean })
                      }
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm text-slate-600 leading-relaxed cursor-pointer"
                    >
                      Acepto recibir información sobre el webinar y otros contenidos relacionados con educación financiera. Puedo cancelar mi suscripción en cualquier momento.
                    </label>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-[#5C5FBE] to-[#7D34F5] hover:from-[#4E52A8] hover:to-[#6B2DD9]"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Registrando..." : "Confirmar Registro"}
                  </Button>
                  
                  <p className="text-xs text-center text-slate-500">
                    Al registrarte, aceptas nuestra política de privacidad y términos de uso.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
          
          <div className="order-1 lg:order-2">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1709715357510-b687304cee3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwbWVldGluZyUyMHByZXNlbnRhdGlvbnxlbnwxfHx8fDE3NjI4MjQ2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Participantes del Webinar"
              className="rounded-lg shadow-2xl w-full h-auto object-cover"
            />
            
            <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
              <h3 className="mb-4">¿Por qué asistir?</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#7D34F5]">✓</span>
                  <span>Webinar 100% gratuito</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#7D34F5]">✓</span>
                  <span>Acceso a material descargable</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#7D34F5]">✓</span>
                  <span>Certificado de participación</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#7D34F5]">✓</span>
                  <span>Sesión interactiva de preguntas</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}