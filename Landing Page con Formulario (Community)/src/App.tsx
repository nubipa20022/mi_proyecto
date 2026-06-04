import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { WebinarDetails } from "./components/WebinarDetails";
import { RegistrationForm } from "./components/RegistrationForm";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <Hero />
      <Benefits />
      <WebinarDetails />
      <RegistrationForm />
      <Footer />
    </div>
  );
}