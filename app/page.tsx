import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
   <div className="flex min-h-screen flex-col bg-white">
    <main className="flex-1">
      <section className="container mx-auto px-4 py-32">
        <div className="margin-x-auto max-w-4xl text-center">
          <h1 className="text-black mb-6 text-6xl font-bold">Um jeito melhor de acompanhar suas aplicações</h1>
          <p className="text-muted-foreground mb-10 text-xl">
            Capture, organize e acompanhe todas as suas aplicações de forma simples e eficiente.
          </p>
          <div className="flex flex-col items-center gap-4">
            <Button size="lg">Comece de graça</Button>
            <p>De graça para sempre, sem compromisso.</p>
          </div>
        </div>
      </section>
    </main>

   </div>
  );
}
