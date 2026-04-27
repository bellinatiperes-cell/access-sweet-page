import { useState } from "react";

const CookieBanner = () => {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border shadow-[var(--shadow-card)]">
      <div className="container flex flex-col gap-4 py-5 lg:flex-row lg:items-center">
        <p className="flex-1 text-sm text-foreground/80 leading-relaxed">
          Usamos cookies pra oferecer a melhor experiência, analisar o uso de nosso site e direcionar conteúdos e anúncios personalizados.
          Pra mais informações, consulte nossa{" "}
          <a href="#" className="underline text-[hsl(var(--brand-red))] font-medium">Diretiva de Privacidade</a>.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setOpen(false)}
            className="px-5 py-3 rounded-full border border-foreground/30 text-sm font-semibold hover:bg-muted transition"
          >
            Rejeitar cookies não necessários
          </button>
          <button
            onClick={() => setOpen(false)}
            className="px-5 py-3 rounded-full border border-foreground/30 text-sm font-semibold hover:bg-muted transition"
          >
            Configurar cookies
          </button>
          <button
            onClick={() => setOpen(false)}
            className="px-5 py-3 rounded-full bg-[hsl(var(--brand-red))] text-white text-sm font-semibold hover:bg-[hsl(var(--brand-red-dark))] transition"
          >
            Aceitar cookies
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
