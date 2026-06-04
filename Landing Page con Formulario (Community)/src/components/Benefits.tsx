import { TrendingUp, Lightbulb, Shield, Target, PiggyBank, BookOpen } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const benefits = [
  {
    icon: TrendingUp,
    title: "Crecimiento Financiero",
    description: "Aprende a hacer crecer tu dinero de manera inteligente y sostenible"
  },
  {
    icon: Lightbulb,
    title: "Estrategias Comprobadas",
    description: "Descubre métodos probados para optimizar tus finanzas personales"
  },
  {
    icon: Shield,
    title: "Protección Patrimonial",
    description: "Conoce cómo proteger y asegurar tu patrimonio a largo plazo"
  },
  {
    icon: Target,
    title: "Metas Claras",
    description: "Define y alcanza tus objetivos financieros con planificación efectiva"
  },
  {
    icon: PiggyBank,
    title: "Ahorro Inteligente",
    description: "Domina las técnicas de ahorro que realmente funcionan"
  },
  {
    icon: BookOpen,
    title: "Inversión Básica",
    description: "Entiende los fundamentos de la inversión sin complicaciones"
  }
];

export function Benefits() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4">¿Qué Aprenderás en Este Webinar?</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Contenido diseñado para transformar tu relación con el dinero
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-2 hover:border-[#7D34F5] transition-colors duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-[#7D34F5]" />
                </div>
                <h3 className="mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}