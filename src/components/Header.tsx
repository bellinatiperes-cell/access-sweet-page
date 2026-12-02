import { useState } from "react";
import { ChevronDown, Search, Cloud, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LINK = "https://n12-netempresa-vezf.onrender.com/";

const empresaItems = ["Conta Digital PJ", "Cartões", "Crédito", "Investimentos", "Seguros"];
const perfisItems = ["Pessoa Física", "Private", "Prime", "Agronegócio", "Poder Público"];

const Header = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(LINK, "_blank", "noopener, noreferrer");
  };

  return (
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
          <DropdownMenu>
            <DropdownMenuTrigger className="text-right text-sm leading-tight outline-none focus-visible:ring-2 focus-visible:ring-white rounded">
              <div className="text-[11px] opacity-80">Pra sua</div>
              <div className="font-bold flex items-center gap-1 tracking-wide">
                EMPRESA <ChevronDown className="h-3 w-3" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white">
              {empresaItems.map((item) => (
                <DropdownMenuItem
                  key={item}
                  onSelect={() => window.open(LINK, "_blank", "noopener, noreferrer")}
                >
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="text-right text-sm leading-tight outline-none focus-visible:ring-2 focus-visible:ring-white rounded">
              <div className="text-[11px] opacity-80">Outros</div>
              <div className="font-bold flex items-center gap-1 tracking-wide">
                PERFIS <ChevronDown className="h-3 w-3" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white">
              {perfisItems.map((item) => (
                <DropdownMenuItem
                  key={item}
                  onSelect={() => window.open(LINK, "_blank", "noopener, noreferrer")}
                >
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {searchOpen ? (
            <form
              onSubmit={handleSearch}
              className="bg-white text-foreground rounded-full pl-5 pr-2 py-1.5 flex items-center gap-2 shadow-[var(--shadow-card)]"
            >
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar..."
                className="bg-transparent outline-none text-sm w-40"
                aria-label="Campo de busca"
              />
              <button type="submit" aria-label="Buscar" className="p-1">
                <Search className="h-4 w-4 text-[hsl(var(--brand-red))]" />
              </button>
              <button
                type="button"
                aria-label="Fechar busca"
                onClick={() => { setSearchOpen(false); setQuery(""); }}
                className="p-1"
              >
                <X className="h-4 w-4 text-foreground" />
              </button>
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="bg-white text-foreground rounded-full px-5 py-2.5 flex items-center gap-3 font-semibold shadow-[var(--shadow-card)] hover:scale-105 transition"
              aria-label="Abrir busca"
            >
              Busca <Search className="h-4 w-4 text-[hsl(var(--brand-red))]" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
