"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const links = [
    { label: t("navbar.home"), href: "/" },
    { label: t("navbar.services"), href: "/services" },
    { label: t("navbar.about"), href: "/about" },
    { label: t("navbar.contact"), href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-md shadow-md z-50 transition-colors">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 hover:scale-105 transition-transform"
        >
          Altea<span className="text-gray-800 dark:text-white">Group</span>
        </Link>

        {/* Menu desktop */}
        <ul className="hidden md:flex space-x-8 text-gray-700 dark:text-gray-200 font-medium">
          {links.map((link, idx) => (
            <li key={idx} className="relative group">
              <Link href={link.href} className="transition-colors">
                {link.label}
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 dark:bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </li>
          ))}
        </ul>

        {/* Actions desktop */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Langues */}
          <div className="flex space-x-2">
            {["fr", "en"].map((lng) => (
              <button
                key={lng}
                onClick={() => setLang(lng)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition shadow-sm ${
                  lang === lng
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 dark:text-white text-gray-800 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {lng.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Dark Mode Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label="Changer le thème"
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition shadow-sm"
            >
              {theme === "light" ? (
                <Moon size={20} className="text-gray-800" />
              ) : (
                <Sun size={20} className="text-yellow-400" />
              )}
            </button>
          )}
        </div>

        {/* Bouton mobile */}
        <button
          aria-label="Ouvrir/fermer le menu"
          className="md:hidden text-gray-700 dark:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        className={`md:hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg px-6 py-6 space-y-6 transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <ul className="flex flex-col space-y-4 text-gray-700 dark:text-gray-200 font-medium">
          {links.map((link, idx) => (
            <li
              key={idx}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Link href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Langues mobile */}
        <div className="flex space-x-2 mt-4">
          {["fr", "en"].map((lng) => (
            <button
              key={lng}
              onClick={() => setLang(lng)}
              className={`flex-1 px-3 py-2 rounded-full text-sm font-medium transition shadow-sm ${
                lang === lng
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 dark:text-white text-gray-800 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {lng.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Dark Mode mobile */}
        {mounted && (
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="mt-6 w-full p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition flex items-center justify-center shadow-sm"
          >
            {theme === "light" ? (
              <Moon size={20} className="text-gray-800" />
            ) : (
              <Sun size={20} className="text-yellow-400" />
            )}
            <span className="ml-2 text-sm font-medium">
              {theme === "light" ? "Mode sombre" : "Mode clair"}
            </span>
          </button>
        )}
      </div>
    </header>
  );
}
