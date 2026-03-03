import Container from "@/components/ui/Container";
import { FOOTER_COLUMNS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-warm-900 text-warm-400 pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="font-serif text-xl font-bold text-white">
              Claudecademia
            </a>
            <p className="mt-4 text-sm leading-relaxed">
              La primera academia en espanol para aprender IA, Claude Code y vibe coding.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-warm-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Claudecademia. Todos los derechos reservados.</p>
        </div>
      </Container>
    </footer>
  );
}
