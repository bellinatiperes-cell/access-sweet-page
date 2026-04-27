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
      <div className="flex items-center gap-6 text-white" />
    </div>
  </header>
);

export default Header;
