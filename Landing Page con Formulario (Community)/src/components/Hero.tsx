import { Calendar, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToForm = () => {
    const formSection = document.getElementById("registro");
    formSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#5C5FBE] via-[#6A4DD4] to-[#7D34F5]">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAzNmMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIuNSIgb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-10"></div>
      
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white relative z-10">
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <span className="text-sm">Webinar Gratuito</span>
            </div>
            
            <h1 className="mb-6 text-white">
              Transforma Tu Futuro Financiero
            </h1>
            
            <p className="mb-8 text-xl text-purple-100 max-w-xl">
              Aprende las estrategias esenciales de educación financiera que te ayudarán a tomar el control de tus finanzas y alcanzar tus metas económicas.
            </p>
            
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>25 de Noviembre, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>7:00 PM - 8:30 PM</span>
              </div>
            </div>
            
            <Button 
              size="lg" 
              className="bg-white text-[#5C5FBE] hover:bg-purple-50"
              onClick={scrollToForm}
            >
              Registrarme Ahora
            </Button>
          </div>
          
          <div className="relative lg:block hidden">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#7D34F5] to-[#5C5FBE] rounded-lg blur-2xl opacity-30"></div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1638275559239-82bfdb0d68c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBlZHVjYXRpb24lMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NjI4MjQ2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Educación Financiera"
              className="relative rounded-lg shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}