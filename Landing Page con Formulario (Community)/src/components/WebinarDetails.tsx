import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CheckCircle2 } from "lucide-react";

const topics = [
  "Fundamentos de la educación financiera personal",
  "Cómo crear y mantener un presupuesto efectivo",
  "Estrategias de ahorro para diferentes objetivos",
  "Introducción a las inversiones básicas",
  "Manejo de deudas y crédito responsable",
  "Planificación financiera a corto y largo plazo",
  "Herramientas digitales para gestionar tus finanzas",
  "Sesión de preguntas y respuestas en vivo"
];

export function WebinarDetails() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="mb-6">Programa del Webinar</h2>
            <p className="text-xl text-slate-600 mb-8">
              Un contenido completo y práctico que podrás aplicar inmediatamente en tu vida financiera.
            </p>
            
            <div className="space-y-4">
              {topics.map((topic, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700">{topic}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-purple-50 rounded-lg border-l-4 border-[#7D34F5]">
              <p className="text-purple-900">
                <strong>Bonus:</strong> Todos los participantes recibirán una guía descargable con plantillas y herramientas para comenzar su plan financiero.
              </p>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#5C5FBE] to-[#7D34F5] rounded-lg blur-xl opacity-50"></div>
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1629124096116-48743a0cea58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN1Y2Nlc3MlMjBncm93dGh8ZW58MXx8fHwxNzYyNzQ1ODMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Crecimiento Financiero"
                className="relative rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}