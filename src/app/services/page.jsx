"use client";
import { useLanguage } from "../../context/LanguageContext";
import { motion } from "framer-motion";
import { Home, Building2, Leaf, Truck } from "lucide-react";
import Link from "next/link";
export default function Services() {
  const { t } = useLanguage();
  const services = [
    {
      id: "immobilier",
      title: t("Immobilier"),
      // desc: t("services.immobilier.short"),
      icon: <Home className="w-10 h-10 text-blue-500" />,
      link: "/immobilier",
    },
    {
      id: "construction",
      title: t("Construction"),
      // desc: t("services.construction.short"),
      icon: <Building2 className="w-10 h-10 text-yellow-500" />,
      link: "/construction",
    },
    {
      id: "agronomie",
      title: t("Agronomie"),
      // desc: t("services.agronomie.short"),
      icon: <Leaf className="w-10 h-10 text-green-500" />,
      link: "/agronomie",
    },
    {
      id: "import_export",
      title: t("Import_Export"),
      // desc: t("services.import_export.short"),
      icon: <Truck className="w-10 h-10 text-red-500" />,
      link: "/import-export",
    },
  ];
  return (
    <section className="px-6 py-16 max-w-7xl mx-auto text-center">
      {" "}
      {/* Titre principal */}{" "}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-4 text-gray-900 dark:text-white"
      >
        {" "}
        {t("nav.services")}{" "}
      </motion.h1>{" "}
      {/* Sous-titre */}{" "}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-lg text-gray-600 dark:text-gray-400 mb-12"
      >
        {" "}
        {t("services.subtitle")}{" "}
      </motion.p>{" "}
      {/* Cartes des services */}{" "}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {" "}
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            {" "}
            {/* Icône */}{" "}
            <div className="flex justify-center mb-4">{service.icon}</div>{" "}
            {/* Titre */}{" "}
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              {" "}
              {service.title}{" "}
            </h3>{" "}
            {/* Description */}{" "}
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {" "}
              {service.desc}{" "}
            </p>{" "}
            {/* Bouton CTA */}{" "}
            <Link
              href={service.link}
              className="inline-block bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              {" "}
              {t("buttons.learn_more")}{" "}
            </Link>{" "}
          </motion.div>
        ))}{" "}
      </div>{" "}
    </section>
  );
}
