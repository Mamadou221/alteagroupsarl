
"use client";
import { useLanguage } from "../../context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <section className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-4 text-center">{t("contactPage.title")}</h1>
        <p className="text-lg text-center mb-8">{t("contactPage.description")}</p>

        <form className="space-y-4">
          <input className="w-full p-3 border rounded" placeholder="Name / Nom" />
          <input className="w-full p-3 border rounded" placeholder="Email" />
          <textarea className="w-full p-3 border rounded" rows="6" placeholder="Message"></textarea>
          <div className="text-center">
            <button className="bg-blue-600 text-white px-6 py-2 rounded">{t("contactPage.title")}</button>
          </div>
        </form>
      </section>
    </main>
  );
}
