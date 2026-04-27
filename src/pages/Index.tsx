import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CookieBanner from "@/components/CookieBanner";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <TopBar />
      <div className="relative">
        <Header />
        <Hero />
      </div>
      <section className="container py-20">
        <h2 className="text-3xl font-bold text-center text-foreground tracking-tight">
          SOLUÇÕES PARA SUA EMPRESA
        </h2>
      </section>
      <CookieBanner />
    </main>
  );
};

export default Index;
