"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

const Facebook = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);
const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
);
const Twitter = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
import { asset } from "@/lib/utils";
import { COMPANY, DEALER_VENTURES_URL, QUOTE_URL } from "@/lib/constants";

const DEALER_UTM = "utm_source=universalinsurancebroker&utm_medium=referral&utm_campaign=footer";
import { useLang, useLocalizePath } from "@/lib/useLang";

const insuranceLinks = [
  { label: { en: "Auto Insurance", es: "Seguro de Auto" }, href: "/auto-insurance" },
  { label: { en: "Commercial Insurance", es: "Seguro Comercial" }, href: "/commercial-insurance" },
  { label: { en: "Home Insurance", es: "Seguro de Hogar" }, href: "/home-insurance" },
  { label: { en: "Health Insurance", es: "Seguro de Salud" }, href: "/health-insurance" },
  { label: { en: "Boat Insurance", es: "Seguro de Botes" }, href: "/guides/florida-boat-insurance" },
];

const companyLinks = [
  { label: { en: "About Us", es: "Nosotros" }, href: "/about" },
  { label: { en: "Locations", es: "Oficinas" }, href: "/locations" },
  { label: { en: "FAQ", es: "Preguntas Frecuentes" }, href: "/faq" },
  { label: { en: "Insurance Guides", es: "Guías de Seguros" }, href: "/guides" },
  { label: { en: "Contact", es: "Contacto" }, href: "/contact" },
  { label: { en: "Get a Quote", es: "Cotizar Ahora" }, href: QUOTE_URL },
  // Our dealer program has its own site; link it from every page so search
  // engines tie the two brands together.
  {
    label: { en: "Universal Dealer Services", es: "Universal Dealer Services" },
    href: `${DEALER_VENTURES_URL}/?${DEALER_UTM}`,
    hrefEs: `${DEALER_VENTURES_URL}/es/?${DEALER_UTM}`,
  },
];

const copy = {
  en: {
    tagline: "All Your Insurance Policies Under One Roof",
    blurb:
      "Your trusted insurance partner in Florida. We help individuals and businesses find the right coverage at competitive rates with personalized service you can count on.",
    services: "Insurance Services",
    company: "Company",
    contact: "Contact Info",
    rights: "All Rights Reserved.",
    licensed: `Licensed Insurance Agency - State of Florida · License #${COMPANY.license}`,
    privacy: "Privacy Policy",
  },
  es: {
    tagline: "Todas Sus Pólizas de Seguro Bajo un Mismo Techo",
    blurb:
      "Seguros Universal Florida (Universal Insurance Brokers) es su aliado de confianza en seguros en Florida. Ayudamos a personas y negocios a encontrar la cobertura adecuada a precios competitivos, con un servicio personalizado en el que puede confiar.",
    services: "Seguros",
    company: "Compañía",
    contact: "Contacto",
    rights: "Todos los derechos reservados.",
    licensed: `Agencia de Seguros con Licencia - Estado de Florida · Licencia #${COMPANY.license}`,
    privacy: "Política de Privacidad",
  },
};

const offices = [
  {
    city: "Boca Raton",
    address: "3200 N Federal Hwy Suite 224",
    state: "FL 33431",
  },
  {
    city: "Lehigh Acres",
    address: "111 Lee Blvd",
    state: "FL 33936",
  },
  {
    city: "Homestead",
    address: "30101 S Dixie Hwy",
    state: "FL 33033",
  },
  {
    city: "Hialeah",
    address: "1943 W 68th St",
    state: "FL 33014",
  },
];

const officeSlug = (city: string) => city.toLowerCase().replace(/\s+/g, "-");

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const lang = useLang();
  const lp = useLocalizePath();
  const t = copy[lang];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" as const },
    }),
  };

  return (
    <footer
      ref={ref}
      className="bg-gradient-to-b from-primary-900 to-primary-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeIn}
          >
            <div className="flex items-center gap-2 mb-4">
              <Image src={asset("/images/logo.webp")} alt="Universal Insurance Brokers" width={160} height={53} className="h-12 w-auto object-contain mix-blend-screen" />
            </div>
            <p className="text-sm font-semibold text-gray-300 mb-3">
              {t.tagline}
            </p>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              {t.blurb}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={COMPANY.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Insurance Services */}
          <motion.div
            custom={1}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeIn}
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              {t.services}
            </h3>
            <ul className="space-y-3">
              {insuranceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={lp(link.href)}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            custom={2}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeIn}
          >
            <h3 className="text-lg font-semibold text-white mb-4">{t.company}</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("http") ? (
                    <a
                      href={lang === "es" && "hrefEs" in link && link.hrefEs ? link.hrefEs : link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label[lang]}
                    </a>
                  ) : (
                    <Link
                      href={lp(link.href)}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label[lang]}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            custom={3}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeIn}
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              {t.contact}
            </h3>
            <div className="space-y-4">
              {offices.map((office) => (
                <div key={office.city} className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
                  <div className="text-sm text-gray-400">
                    <Link
                      href={lp(`/locations/${officeSlug(office.city)}`)}
                      className="font-medium text-gray-300 hover:text-white underline-offset-2 hover:underline"
                    >
                      {office.city}:
                    </Link>{" "}
                    {office.address}, {office.state}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                <a
                  href="tel:2392042208"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  (239) 204-2208
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>
            &copy; 2016–{new Date().getFullYear()} Universal Insurance Brokers&trade;. {t.rights}{" "}
            <Link href={lp("/privacy")} className="underline-offset-2 hover:text-white hover:underline">
              {t.privacy}
            </Link>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {t.licensed}
          </p>
        </div>
      </div>
    </footer>
  );
}
