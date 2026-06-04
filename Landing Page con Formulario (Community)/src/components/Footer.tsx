import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white mb-4">Educación Financiera</h3>
            <p className="text-sm">
              Comprometidos con tu crecimiento financiero y bienestar económico.
            </p>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Contacto</h4>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                info@educacionfinanciera.com
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#7D34F5] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#7D34F5] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#7D34F5] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#7D34F5] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>&copy; 2025 Educación Financiera. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}