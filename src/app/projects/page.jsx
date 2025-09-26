
"use client";
import { useLanguage } from "../../context/LanguageContext";

export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <section className="max-w-5xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-4 text-center">{t("projects.title")}</h1>
        <p className="text-lg text-center mb-8">{t("projects.description")}</p>
        {/* Placeholder grid for projects */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">Project 1</div>
          <div className="p-6 border rounded-lg">Project 2</div>
          <div className="p-6 border rounded-lg">Project 3</div>
        </div>
      </section>
    </main>
  );
}
