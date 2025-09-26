"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  fr: {
    navbar: { home: "Accueil", services: "Services", projects: "Projets", about: "À propos", contact: "Contact" },
    footer: { about: "À propos", services: "Services", contact: "Contact", rights: "Tous droits réservés © Altea Group" },
    home: {
      heroTitle: "Bienvenue chez Altea Group",
      heroSubtitle: "Votre partenaire de confiance dans l'immobilier, la construction, l'agronomie et l'import/export",
      heroButton: "Découvrir nos services",
      servicesTitle: "Nos Services",
      servicesDescription: "Nous offrons une gamme complète de services adaptés à vos besoins professionnels.",
      aboutTitle: "À propos de nous",
      aboutDescription: "Altea Group est une entreprise innovante qui accompagne ses clients dans divers secteurs clés.",
      contactTitle: "Contactez-nous",
      contactDescription: "Vous avez un projet ? Parlons-en ensemble."
    },
    services: {
      title: "Nos Services",
      subtitle: "Des solutions complètes conçues pour accélérer vos ambitions.",
      realEstate: "Immobilier",
      realEstateDesc: "Découvrez nos solutions immobilières adaptées à vos besoins.",
      realEstateFeatures: ["Acquisition & Vente", "Gestion locative", "Études de marché", "Conseil fiscal immobilier"],
      construction: "Construction",
      constructionDesc: "Des projets de construction réalisés avec expertise et fiabilité.",
      constructionFeatures: ["Gestion de projet", "Ingénierie", "Suivi qualité", "Maintenance post-livraison"],
      agronomy: "Agronomie",
      agronomyDesc: "Des solutions agricoles modernes et durables.",
      agronomyFeatures: ["Optimisation des rendements", "Irrigation intelligente", "Conseil variétal", "Agroécologie"],
      importExport: "Import/Export",
      importExportDesc: "Faciliter vos échanges internationaux en toute sécurité.",
      importExportFeatures: ["Sourcing global", "Logistique & Douanes", "Contrôle qualité", "Financement international"]
    },
    servicePages: {
      realEstate: { title: "Immobilier", description: "Nous vous accompagnons dans l'achat, la vente et la gestion de vos biens immobiliers avec professionnalisme et transparence.", highlights: ["Audits rapides", "Réseau d'acheteurs", "Estimation fiable"] },
      construction: { title: "Construction", description: "Nous réalisons vos projets de construction avec des normes de qualité élevées et une expertise reconnue.", highlights: ["Planning détaillé", "Gestion sous-traitants", "Respect des coûts"] },
      agronomy: { title: "Agronomie", description: "Nous proposons des solutions agricoles modernes et durables pour améliorer vos rendements.", highlights: ["Conseil terrain", "Solutions durables", "Suivi saisonnier"] },
      importExport: { title: "Import/Export", description: "Nous facilitons vos échanges commerciaux internationaux avec fiabilité et sécurité.", highlights: ["Réseau d'agents", "Contrôle logistique", "Assurance cargo"] },
      contactButton: "Contactez-nous"
    },
    about: {
      title: "À propos de nous",
      description: "Altea Group est une entreprise innovante active dans l'immobilier, la construction, l'agronomie et l'import/export.",
      missionTitle: "Notre mission",
      missionText: "Créer des solutions durables et performantes pour accompagner la croissance de nos clients.",
      visionTitle: "Notre vision",
      visionText: "Être un acteur de référence en Afrique de l’Ouest grâce à la qualité, l’éthique et la proximité avec nos partenaires et clients.",
      valuesTitle: "Nos valeurs",
      values: ["Qualité", "Transparence", "Durabilité", "Proximité"],
      teamTitle: "Notre équipe",
      teamIntro: "Une équipe pluridisciplinaire et engagée, dédiée à la réussite de vos projets."
    },
    projects: { title: "Nos projets", description: "Découvrez quelques-unes de nos réalisations et collaborations réussies." },
    contactPage: {
      title: "Contactez-nous",
      description: "Remplissez le formulaire ci-dessous pour discuter de votre projet avec notre équipe.",
      placeholderName: "Nom / Prénom",
      placeholderEmail: "Email",
      placeholderMessage: "Décrivez votre projet...",
      submit: "Envoyer le message",
      phone: "Téléphone",
      emailContact: "contact@alteagroup.com",
      address: "Siège: Rue Exemple, Ville, Pays"
    },
    buttons: { learn_more: "En savoir plus", show_less: "Réduire", request_quote: "Demander un devis" },
    nav: { services: "Services" }
  },
  en: {
    navbar: { home: "Home", services: "Services", projects: "Projects", about: "About", contact: "Contact" },
    footer: { about: "About", services: "Services", contact: "Contact", rights: "All rights reserved © Altea Group" },
    home: {
      heroTitle: "Welcome to Altea Group",
      heroSubtitle: "Your trusted partner in real estate, construction, agronomy and import/export",
      heroButton: "Discover our services",
      servicesTitle: "Our Services",
      servicesDescription: "We offer a complete range of services tailored to your professional needs.",
      aboutTitle: "About us",
      aboutDescription: "Altea Group is an innovative company supporting its clients across key industries.",
      contactTitle: "Contact us",
      contactDescription: "Do you have a project? Let's talk about it."
    },
    services: {
      title: "Our Services",
      subtitle: "Complete solutions designed to accelerate your ambitions.",
      realEstate: "Real Estate",
      realEstateDesc: "Discover our real estate solutions tailored to your needs.",
      realEstateFeatures: ["Acquisition & Sales", "Property Management", "Market Studies", "Tax advice"],
      construction: "Construction",
      constructionDesc: "Construction projects carried out with expertise and reliability.",
      constructionFeatures: ["Project Management", "Engineering", "Quality Control", "Post-delivery maintenance"],
      agronomy: "Agronomy",
      agronomyDesc: "Modern and sustainable agricultural solutions.",
      agronomyFeatures: ["Yield optimization", "Smart irrigation", "Varietal advice", "Agroecology"],
      importExport: "Import/Export",
      importExportDesc: "Facilitating your international trade securely.",
      importExportFeatures: ["Global sourcing", "Logistics & Customs", "Quality control", "International financing"]
    },
    servicePages: {
      realEstate: { title: "Real Estate", description: "We support you in buying, selling, and managing real estate with professionalism and transparency.", highlights: ["Fast audits", "Buyer network", "Reliable valuation"] },
      construction: { title: "Construction", description: "We carry out your construction projects with high-quality standards and recognized expertise.", highlights: ["Detailed planning", "Subcontractor management", "Cost control"] },
      agronomy: { title: "Agronomy", description: "We provide modern and sustainable agricultural solutions to improve your yields.", highlights: ["Field advice", "Sustainable solutions", "Seasonal follow-up"] },
      importExport: { title: "Import/Export", description: "We facilitate your international trade exchanges with reliability and security.", highlights: ["Agent network", "Logistics control", "Cargo insurance"] },
      contactButton: "Contact us"
    },
    about: {
      title: "About us",
      description: "Altea Group is an innovative company operating in real estate, construction, agronomy and import/export.",
      missionTitle: "Our mission",
      missionText: "Create sustainable and high-performance solutions to support our clients' growth.",
      visionTitle: "Our vision",
      visionText: "To become a benchmark player in West Africa through quality, ethics, and proximity with our partners and clients.",
      valuesTitle: "Our values",
      values: ["Quality", "Transparency", "Sustainability", "Proximity"],
      teamTitle: "Our team",
      teamIntro: "A multidisciplinary and committed team, focused on your project's success."
    },
    projects: { title: "Our Projects", description: "Discover some of our successful projects and collaborations." },
    contactPage: {
      title: "Contact us",
      description: "Fill out the form below to discuss your project with our team.",
      placeholderName: "Full name",
      placeholderEmail: "Email",
      placeholderMessage: "Describe your project...",
      submit: "Send message",
      phone: "Phone",
      emailContact: "contact@alteagroup.com",
      address: "Head office: Example Street, City, Country"
    },
    buttons: { learn_more: "Learn more", show_less: "Show less", request_quote: "Request a quote" },
    nav: { services: "Our Services" }
  }
};

const LanguageContext = createContext(undefined);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("altea-lang");
      if (saved) setLang(saved);
    } catch (e) {
      console.error("Erreur accès localStorage:", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("altea-lang", lang);
    } catch (e) {
      console.error("Erreur sauvegarde localStorage:", e);
    }
  }, [lang]);

  const t = (key) => {
    if (!key) return "";
    const parts = key.split(".");
    let cur = translations[lang] || {};
    for (let p of parts) {
      if (cur[p] === undefined) return key;
      cur = cur[p];
    }
    return cur;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

export default LanguageContext;
