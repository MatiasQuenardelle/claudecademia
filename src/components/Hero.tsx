import Container from "@/components/ui/Container";
import EmailForm from "@/components/ui/EmailForm";
import { STATS } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary-500">
            Academia de IA para Hispanohablantes
          </p>

          <h1 className="font-serif text-4xl font-bold leading-tight text-warm-800 sm:text-5xl lg:text-6xl">
            Domina Claude Code y el Vibe Coding
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-warm-500 sm:text-xl">
            Aprende a programar con inteligencia artificial, generar imagenes y
            crear videos con IA. El primer programa en espanol para principiantes
            y creadores.
          </p>

          <div className="mt-10 mx-auto max-w-xl">
            <p className="mb-3 text-sm font-medium text-warm-600">
              Descarga la guia gratuita: &ldquo;5 Proyectos para Empezar con Claude Code&rdquo;
            </p>
            <EmailForm />
          </div>

          <p className="mt-6 text-xs text-warm-400">
            Unete a +500 estudiantes hispanos aprendiendo IA
          </p>
        </div>

        {/* Social Proof Bar */}
        <div className="mt-16 grid grid-cols-2 gap-6 rounded-2xl border border-warm-100 bg-warm-50 px-8 py-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-warm-800">{stat.value}</p>
              <p className="mt-1 text-sm text-warm-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
