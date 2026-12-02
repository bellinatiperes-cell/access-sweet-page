import { Lock, ChevronDown, Accessibility } from "lucide-react";

const TopBar = () => (
  <div
    className="w-full text-white text-xs"
    style={{ background: "var(--gradient-topbar)" }}
  >
    <div className="container flex items-center justify-between h-10">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 font-semibold tracking-wide">
          <Lock className="h-3.5 w-3.5" />
          <span>BRADESCO NET EMPRESA:</span>
        </div>
        <a
          href="https://n12-netempresa-vezf.onrender.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[hsl(var(--brand-blue))] hover:brightness-110 transition px-4 py-1.5 rounded-full font-bold tracking-wider"
        >
          ACESSO À CONTA
        </a>
        <button className="hidden md:flex items-center gap-1 font-semibold tracking-wider">
          COMO USAR <ChevronDown className="h-3 w-3" />
        </button>
      </div>
      <button className="flex items-center gap-2 font-semibold tracking-wider">
        ACESSIBILIDADE
        <span className="bg-white/20 rounded-full p-1">
          <Accessibility className="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  </div>
);

export default TopBar;
