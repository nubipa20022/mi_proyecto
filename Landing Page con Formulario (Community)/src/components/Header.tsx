import { GraduationCap } from "lucide-react";

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
            <div className="w-10 h-10 bg-gradient-to-br from-white to-purple-100 rounded-full flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-[#7D34F5]" />
            </div>
            <div>
              <h1 className="text-white leading-tight">EduFinanzas</h1>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
