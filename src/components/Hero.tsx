import { ChevronRight, Monitor, PackagePlus, Handshake, User, Smartphone, Phone, AlertTriangle } from "lucide-react";
import heroImg from "@/assets/hero-businessman.jpg";

const sidebarItems = [
  { icon: Monitor, label: "Bradesco Net Empresa" },
  { icon: PackagePlus, label: "Produtos e Serviços" },
  { icon: Handshake, label: "Parcerias e Oportunidades" },
  { icon: User, label: "MEI" },
  { icon: Smartphone, label: "App Net Empresa" },
  { icon: Phone, label: "Atendimento" },
];

const Hero = () => (
  <section className="relative overflow-hidden pt-[40px]" style={{ background: "var(--gradient-hero)" }}>
    <img
      src={heroImg}
      alt="Empresário usando tablet"
      className="absolute right-0 top-0 h-full w-1/2 object-cover object-left mix-blend-screen opacity-95"
    />
    <div className="container relative pt-32 pb-24 min-h-[680px]">
      <aside className="absolute left-4 top-32 w-72 z-10">
        <button className="w-full flex items-center justify-between bg-[hsl(var(--brand-blue))] text-white px-5 py-4 rounded-md font-bold tracking-wide shadow-[var(--shadow-card)]">
          ABRA SUA CONTA
          <span className="bg-[hsl(var(--brand-red))] rounded-full p-1"><ChevronRight className="h-3 w-3" /></span>
        </button>
        <nav className="bg-white rounded-b-md shadow-[var(--shadow-card)] mt-1 overflow-hidden">
          {sidebarItems.map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              className="flex items-center gap-4 px-5 py-3.5 text-sm text-foreground hover:bg-muted border-b border-border last:border-0 transition"
            >
              <Icon className="h-5 w-5 text-[hsl(var(--brand-red))]" strokeWidth={1.5} />
              <span className="font-medium leading-tight">{label}</span>
            </a>
          ))}
        </nav>
      </aside>

      <div className="ml-80 max-w-2xl text-white relative z-10">
        <AlertTriangle className="h-32 w-32 mb-6 text-white drop-shadow-[0_0_30px_hsl(0_0%_0%/0.5)] fill-[hsl(var(--brand-red-deep))]" strokeWidth={1.5} />
        <h1 className="text-5xl lg:text-6xl font-bold mb-6 tracking-tight">Alerta de Segurança</h1>
        <p className="text-2xl lg:text-3xl font-light leading-snug mb-10 max-w-xl">
          Evite prejuízos financeiros conhecendo os golpes mais aplicados contra empresas.
        </p>
        <button className="bg-white text-[hsl(var(--brand-red))] px-10 py-4 rounded-full font-semibold text-lg shadow-[var(--shadow-card)] hover:scale-105 transition">
          Proteja seu negócio
        </button>

        <div className="flex items-center gap-2 mt-16">
          <span className="h-2 w-2 rounded-full bg-white/50" />
          <span className="h-2 w-2 rounded-full bg-white/50" />
          <span className="h-3 w-3 rounded-full border-2 border-white" />
          <span className="h-2 w-2 rounded-full bg-white/50" />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
