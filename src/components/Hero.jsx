"use client";

export default function Hero({ title, subtitle, buttonText, buttonLink }) {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('https://www.lamy-expertise.fr/wp-content/uploads/2021/05/differents-types-de-mur.jpg')", // image locale dans /public/images
      }}
    >
      {/* Overlay sombre pour contraste */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Contenu */}
      <div className="relative z-10 max-w-3xl text-white px-4">
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <p className="mb-6">{subtitle}</p>
        <a
          href={buttonLink || "/services"}
          className="inline-block bg-white text-blue-600 font-semibold hover:bg-gray-100 px-6 py-3 rounded transition"
        >
          {buttonText}
        </a>
      </div>
    </section>
  );
}
