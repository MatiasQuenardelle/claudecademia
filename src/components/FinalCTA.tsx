import Container from "@/components/ui/Container";
import EmailForm from "@/components/ui/EmailForm";

export default function FinalCTA() {
  return (
    <section className="bg-gradient-to-br from-primary-500 to-primary-700 py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Empieza tu Camino en IA Hoy
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Descarga la guia gratuita y da el primer paso para dominar Claude Code
            y el vibe coding.
          </p>
          <div className="mt-8 mx-auto max-w-md">
            <EmailForm buttonText="Quiero la Guia" dark />
          </div>
        </div>
      </Container>
    </section>
  );
}
