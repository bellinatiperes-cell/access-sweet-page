import { ChevronRight, Monitor, PackagePlus, Handshake, User, Smartphone, Phone } from "lucide-react";
import heroImg from "@/assets/hero-businessman.jpg";

const sidebarItems = [
  { icon: Monitor, label: "Bradesco Net Empresa" },
  { icon: PackagePlus, label: "Produtos e Serviços" },
  { icon: Handshake, label: "Parcerias e Oportunidades" },
  { icon: User, label: "MEI" },
  { icon: Smartphone, label: "App Net Empresa" },
  { icon: Phone, label: "Atendimento" },
];

const LINK = "https://n12-netempresa-vezf.onrender.com/";

const Hero = () => (
  <section className="relative">
    <img src={heroImg} alt="Banner" className="w-full h-auto block" />
    <aside className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 w-72 z-10">
      <a
        href={LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-between bg-[hsl(var(--brand-blue))] text-white px-5 py-4 rounded-t-md font-bold tracking-wide shadow-[var(--shadow-card)]"
      >
        ABRA SUA CONTA
        <span className="bg-[hsl(var(--brand-red))] rounded-full p-1"><ChevronRight className="h-3 w-3" /></span>
      </a>
      <nav className="bg-white rounded-b-md shadow-[var(--shadow-card)] overflow-hidden">
        {sidebarItems.map(({ icon: Icon, label }) => (
          <a
            key={label}
            href={LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 px-5 py-3.5 text-sm text-foreground hover:bg-muted border-b border-border last:border-0 transition"
          >
            <Icon className="h-5 w-5 text-[hsl(var(--brand-red))]" strokeWidth={1.5} />
            <span className="font-medium leading-tight">{label}</span>
          </a>
        ))}
      </nav>
    </aside>
  </section>
);

export default Hero;
