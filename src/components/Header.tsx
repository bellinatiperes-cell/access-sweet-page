import { ChevronDown, Search, Cloud } from "lucide-react";

const Header = () => (
  <header className="absolute top-10 left-0 right-0 z-20">
    <div className="container flex items-center justify-between py-5">
      <a href="/" className="flex items-center gap-2 text-white">
        <Cloud className="h-9 w-9 fill-white" strokeWidth={0} />
        <div className="leading-tight">
          <div className="text-2xl font-bold tracking-tight">bradesco</div>
          <div className="text-[11px] tracking-wider">empresas e negócios</div>
        </div>
      </a>
      <div className="flex items-center gap-6 text-white">
        <button className="text-right text-sm leading-tight">
          <div className="text-[11px] opacity-80">Pra sua</div>
          <div className="font-bold flex items-center gap-1 tracking-wide">EMPRESA <ChevronDown className="h-3 w-3" /></div>
        </button>
        <button className="text-right text-sm leading-tight">
          <div className="text-[11px] opacity-80">Outros</div>
          <div className="font-bold flex items-center gap-1 tracking-wide">PERFIS <ChevronDown className="h-3 w-3" /></div>
        </button>
        <button className="bg-white text-foreground rounded-full px-5 py-2.5 flex items-center gap-3 font-semibold shadow-[var(--shadow-card)]">
          Busca <Search className="h-4 w-4 text-[hsl(var(--brand-red))]" />
        </button>
      </div>
    </div>
  </header>
);

export default Header;
