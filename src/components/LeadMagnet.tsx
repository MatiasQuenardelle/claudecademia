import Container from "@/components/ui/Container";
import EmailForm from "@/components/ui/EmailForm";
import { LEAD_MAGNET_POINTS } from "@/lib/constants";

export default function LeadMagnet() {
  return (
    <section id="guia" className="bg-warm-50 py-20">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Ebook mockup */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Book shadow */}
              <div className="absolute inset-4 -rotate-3 rounded-2xl bg-primary-100" />
              {/* Book cover */}
              <div className="relative rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-500 to-primary-700 px-10 py-14 text-white shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                  Guia Gratuita
                </p>
                <h3 className="mt-4 font-serif text-2xl font-bold leading-tight">
                  5 Proyectos para Empezar con Claude Code
                </h3>
                <p className="mt-3 text-sm text-white/70">Claudecademia</p>
                <div className="mt-8 h-px bg-white/20" />
                <p className="mt-4 text-xs text-white/50">
                  PDF &middot; 25 paginas &middot; Espanol
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-500">
              Recurso Gratuito
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-warm-800">
              Tu Primer Paso hacia el Vibe Coding
            </h2>
            <p className="mt-4 text-warm-500">
              Descarga la guia y aprende a construir 5 proyectos reales con
              Claude Code, sin experiencia previa.
            </p>

            <ul className="mt-6 space-y-3">
              {LEAD_MAGNET_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-warm-600">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <EmailForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
