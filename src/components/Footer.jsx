"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Facebook, Twitter, Linkedin, Mail, ArrowUp } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <footer className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Colonne 1 - Logo & description */}
          <div>
            <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400 inline-block">
              Altea<span className="text-gray-800 dark:text-white">Group</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400 max-w-sm mx-auto md:mx-0">
              {t("footer description")}
            </p>
          </div>

          {/* Colonne 2 - Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
              {t("Quick Links")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {t("footer.about")}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {t("footer.services")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {t("footer.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 - Réseaux sociaux */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
              {t("Follow Us")}
            </h3>
            <div className="flex justify-center md:justify-start gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-blue-600 hover:text-white transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-sky-500 hover:text-white transition"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-blue-700 hover:text-white transition"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:contact@alteagroup.com"
                aria-label="Email"
                className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-green-600 hover:text-white transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bas de page */}
        <div className="border-t border-gray-200 dark:border-gray-700 text-center py-5">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} <span className="font-semibold">Altea Group</span>. {t("footer.rights")}
          </p>
        </div>
      </footer>

      {/* Bouton flottant "remonter en haut" */}
      <button
        onClick={scrollToTop}
        aria-label={t("footer.backToTop")}
        title={t("footer.backToTop")}
        className={`fixed right-6 bottom-6 z-50 p-3 rounded-full shadow-lg transition-transform duration-200 ${
          showTop ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 pointer-events-none"
        } bg-white dark:bg-gray-800 text-blue-600 dark:text-white hover:scale-105`}
      >
        <span className="sr-only">{t("footer.backToTop")}</span>
        <ArrowUp size={18} />
      </button>
    </>
  );
}
