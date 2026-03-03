import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { STEPS } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section id="metodologia" className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Metodologia"
          title="Empieza a Crear con IA en 3 Pasos"
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.number} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-xl font-bold text-primary-500">
                {step.number}
              </div>
              <h3 className="mt-6 font-serif text-lg font-bold text-warm-800">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
