"use client";
import { useLanguage } from "../../context/LanguageContext";
import Section from "../../components/Section";
import Image from "next/image";

export default function ServicePage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 pt-20">
      <Section>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Texte */}
            <div>
              <h1 className="text-4xl font-bold mb-4">
                {t("servicePages.agronomy.title")}
              </h1>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                {t("servicePages.agronomy.description")}
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-6">
                {(t("servicePages.agronomy.highlights") || []).map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              <a
                href="/contact"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded"
              >
                {t("servicePages.contactButton")}
              </a>
            </div>

            {/* Image */}
            <div className="w-full">
              <Image
                src="https://st3.depositphotos.com/1006220/19187/i/450/depositphotos_191875812-stock-photo-aerial-view-of-farming-tractor.jpg"
                alt="Agronomie"
                width={600}
                height={400}
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
