"use client";
import Hero from "../components/Hero";
import Section from "../components/Section";
import { useLanguage } from "../context/LanguageContext";
import { Home as HomeIcon, Building2, Leaf, Truck } from "lucide-react"; // ✅ icône renommée
import Link from "next/link";

export default function Home() {
  const { t } = useLanguage();

  const services = [
    {
      id: "immobilier",
      href: "/immobilier",
      img: "https://dst-immobilier-senegal.com/wp-content/uploads/2025/04/11108772-1592902603.71.jpg",
      title: "services.realEstate",
      description: "services.realEstateDesc",
    },
    {
      id: "construction",
      href: "/construction",
      img: "https://dst-immobilier-senegal.com/wp-content/uploads/2025/04/btp-2-e1645605771420.jpg",
      title: "services.construction",
      description: "services.constructionDesc",
    },
    {
      id: "agronomie",
      href: "/agronomie",
      img: "https://www.sencampus.com/content/uploads/Ingenieur-agronome-850x478.png",
      title: "services.agronomy",
      description: "services.agronomyDesc",
    },
    {
      id: "import_export",
      href: "/import-export",
      img: "https://hexagone-si.com/wp-content/uploads/2022/11/export-import-dakar-senegal-hexagone.png",
      title: "services.importExport",
      description: "services.importExportDesc",
    },
  ];

  return (
    <main className="flex flex-col">
      <Hero
        title={t("home.heroTitle")}
        subtitle={t("home.heroSubtitle")}
        buttonText={t("home.heroButton")}
        buttonLink="/services"
      />

      <Section
        id="services"
        title={t("home.servicesTitle")}
        description={t("home.servicesDescription")}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="relative group block rounded-lg overflow-hidden shadow hover:shadow-xl transition"
            >
              <img
                src={service.img}
                alt={t(service.title)}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-4">
                {service.icon}
                <h3 className="text-lg font-semibold mt-2">{t(service.title)}</h3>
                <p className="text-sm mt-1 text-center">
                  {t(service.description)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        id="about"
        title={t("home.aboutTitle")}
        description={t("home.aboutDescription")}
      />

      <Section
        id="contact"
        title={t("home.contactTitle")}
        description={t("home.contactDescription")}
      >
        <div className="mt-4">
          <Link
            href="/contact"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded shadow transition"
          >
            {t("servicePages.contactButton")}
          </Link>
        </div>
      </Section>
    </main>
  );
}
