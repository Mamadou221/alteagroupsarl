
"use client";
export default function Section({ id, title, description, children }) {
  return (
    <section id={id} className="py-16 bg-white dark:bg-gray-950 text-center">
      <div className="container mx-auto px-6">
        {title && <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{title}</h2>}
        {description && <p className="text-gray-600 dark:text-gray-300 mb-6">{description}</p>}
        {children}
      </div>
    </section>
  );
}
