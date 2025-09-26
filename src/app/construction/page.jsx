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
                {t("servicePages.construction.title")}
              </h1>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                {t("servicePages.construction.description")}
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-6">
                {(t("servicePages.construction.highlights") || []).map((h, i) => (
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
                src="https://www.helvetia.com/fr/web/fr/assurances-helvetia/_jcr_content/homeparsys-01/teaserrow_1257584108/imageteaser_copy_445_1824316596/image.1661331506298.transform-fp/1920x1080/helvetia-assurances-construction-01.jpg"
                alt="Construction"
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
