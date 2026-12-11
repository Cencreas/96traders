import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { CONTACT } from "../config";
import Eyebrow from "./Eyebrow";
import Tilt from "./effects/Tilt";

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12.004 2.003c-5.523 0-9.997 4.474-9.997 9.997 0 1.762.463 3.484 1.342 4.995l-1.426 5.217a1 1 0 0 0 1.236 1.236l5.217-1.426a9.953 9.953 0 0 0 4.995 1.342c5.523 0 9.997-4.474 9.997-9.997s-4.474-9.997-9.997-9.997zm0 18.001a7.96 7.96 0 0 1-4.073-1.13l-.291-.17-3.099.848.848-3.099-.17-.291a7.96 7.96 0 0 1-1.13-4.073c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8zm4.392-6.563c-.241-.121-1.428-.705-1.648-.785-.221-.08-.382-.121-.543.121-.161.241-.623.785-.763.947-.141.161-.281.181-.523.06-.241-.121-1.018-.375-1.94-1.193-.717-.639-1.203-1.428-1.344-1.669-.141-.241-.015-.372.106-.493.109-.108.241-.281.362-.422.121-.141.161-.241.241-.402.08-.161.04-.302-.02-.422-.06-.121-.543-1.312-.744-1.797-.196-.471-.396-.406-.543-.414l-.462-.008c-.161 0-.422.06-.643.302-.221.241-.843.824-.843 2.008s.863 2.331.983 2.493c.121.161 1.697 2.594 4.119 3.531.576.198 1.025.316 1.376.405.577.146 1.102.125 1.518.076.463-.056 1.428-.583 1.631-1.146.201-.563.201-1.045.141-1.146-.06-.101-.22-.161-.461-.282z" />
  </svg>
);

const CONTACT_ROWS = [
  { icon: Phone, label: "Telefone", value: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: MapPin, label: "Localização", value: CONTACT.address },
];

const Contact = () => {
  return (
    <section id="contact" className="pb-20 md:pb-28 scroll-mt-16 md:scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex justify-center">
            <Eyebrow>Contactos</Eyebrow>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">
            Vamos Falar Sobre a Sua Próxima Compra
          </h2>
          <p className="mt-4 text-gray-600">
            Entre em contacto connosco para pedir um orçamento ou esclarecer
            dúvidas sobre os nossos serviços.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* WhatsApp + dados */}
          <Tilt
            max={3}
            className="rounded-3xl bg-gradient-to-br from-primary-deep via-primary-dark to-primary p-8 shadow-lg hover:shadow-2xl flex flex-col text-white"
          >
            <div className="text-center">
              <h3 className="text-xl font-bold">Fale Connosco pelo WhatsApp</h3>
              <p className="mt-1 text-sm text-white/75">
                A forma mais rápida de pedir um orçamento.
              </p>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition-colors shadow-lg"
              >
                <WhatsAppIcon size={24} />
                WhatsApp
              </a>
            </div>

            <ul className="mt-8 pt-8 border-t border-white/15 space-y-5">
              {CONTACT_ROWS.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-secondary">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-white/60">
                      {label}
                    </p>
                    {href ? (
                      <a href={href} className="font-medium text-white hover:text-secondary transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <div className="border-t border-white/15 pt-6 flex items-center gap-4">
                <span className="text-sm font-bold">Siga-nos</span>
                <a
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook da The 96 Traders"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-secondary transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da The 96 Traders"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-secondary transition-colors"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </Tilt>

          {/* Mapa */}
          <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm min-h-[320px]">
            <iframe
              src={CONTACT.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da The 96 Traders no mapa"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
