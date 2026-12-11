import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { CONTACT, NAV_ITEMS, scrollToSection } from "../config";

const Footer = () => {
  return (
    <footer className="bg-primary-deep text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1.3fr]">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/LOGO4.2.png" alt="" width={40} height={30} loading="lazy" className="h-11 w-auto" />
              <span className="text-2xl font-bold font-playfair">
                The 96 Traders
              </span>
            </div>
            <p className="text-white/70 max-w-md leading-relaxed">
              Especialistas em consultoria de aquisições directas da China para
              Moçambique. Ligamos a sua empresa aos melhores fornecedores,
              garantindo qualidade e eficiência em todo o processo.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da The 96 Traders"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-secondary transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da The 96 Traders"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-secondary transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Ligações Rápidas</h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contactos</h3>
            <ul className="space-y-3 text-white/70">
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-3 hover:text-white">
                  <Phone size={16} className="text-secondary shrink-0" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-white">
                  <Mail size={16} className="text-secondary shrink-0" />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-secondary shrink-0 mt-1" />
                {CONTACT.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-white/60">
          <p>
            © {new Date().getFullYear()} The 96 Traders. Todos os direitos
            reservados.
          </p>
          <p>
            Desenvolvido pela{" "}
            <a
              href="https://www.96tech.co.mz/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white hover:underline"
            >
              96 Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
