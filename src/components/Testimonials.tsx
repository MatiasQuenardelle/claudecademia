import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Testimonios"
          title="Lo que Dicen Nuestros Estudiantes"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-warm-100 bg-white p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 text-primary-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="mt-4 text-sm leading-relaxed text-warm-600">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="mt-6 border-t border-warm-100 pt-4">
                <p className="text-sm font-semibold text-warm-800">{t.name}</p>
                <p className="text-xs text-warm-400">
                  {t.role} &middot; {t.country}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
