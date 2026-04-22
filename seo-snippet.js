// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.brandoncarcella.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.brandoncarcella.com/","title_tag":"Custom Furniture Palmyra & Hershey | Brandon Carcella Co.","meta_description":"Handcrafted furniture in Palmyra and Hershey, PA. Custom furniture design, sustainable materials, and quality pieces built to last at competitive prices."},{"page_url":"https://www.brandoncarcella.com/contact-9","title_tag":"Custom Furniture Palmyra Consultation | Brandon Carcella","meta_description":"Contact us in Palmyra, PA for custom furniture design consultations and inquiries. Discuss your project, pricing, and handcrafted furniture options today."},{"page_url":"https://www.brandoncarcella.com/book-online","title_tag":"Furniture Design Consultation Palmyra | Brandon Carcella","meta_description":"Book a furniture design consultation in Palmyra, PA. Schedule new project consults or existing project meetings for custom furniture tailored to your space."},{"page_url":"https://www.brandoncarcella.com/portfolio","title_tag":"Custom Furniture Palmyra Portfolio | Brandon Carcella","meta_description":"Explore our portfolio of handcrafted, custom furniture from Palmyra, PA. View unique designs, quality craftsmanship, and tailored furniture solutions."},{"page_url":"https://www.brandoncarcella.com/blog","title_tag":"Furniture Design & Custom Furniture Blog | Brandon Carcella","meta_description":"Read our blog on furniture design, custom furniture creation, artisan craftsmanship, and tailored furniture solutions for homes in Palmyra and Hershey, PA."},{"page_url":"https://www.brandoncarcella.com/services-5","title_tag":"Custom Furniture For Sale Palmyra | Brandon Carcella","meta_description":"Shop handcrafted coffee tables and custom furniture for sale in Palmyra, PA. Contact us for pricing, custom bases, and affordable custom furniture options."},{"page_url":"https://www.brandoncarcella.com/category/all-products","title_tag":"Branded Furniture Merch & Gifts | Brandon Carcella Co.","meta_description":"Shop branded merchandise, apparel, and accessories from Brandon Carcella Co. Perfect gifts to pair with custom furniture and artisan furniture designs."},{"page_url":"https://www.brandoncarcella.com/gift-card","title_tag":"Custom Furniture Gift Card Palmyra | Brandon Carcella","meta_description":"Give the gift of custom furniture with a Brandon Carcella Co. eGift Card. Perfect for furniture design consultations, handcrafted pieces, and home upgrades."}],"keywords":["custom furniture palmyra","furniture design","custom furniture hershey","handcrafted furniture pa","quality furniture palmyra","furniture hershey","furniture design consultation","sustainable furniture palmyra","furniture palmyra","affordable custom furniture"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.brandoncarcella.com/#localbusiness",
  "name": "Brandon Carcella Company LLC",
  "url": "https://www.brandoncarcella.com/",
  "image": [
    "https://static.wixstatic.com/media/4b230e_d293c7490baa4cffbde69440ae6d43c6~mv2.jpg/v1/fill/w_121,h_111,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_0707.jpg",
    "https://static.wixstatic.com/media/4b230e_a736c1dc260f4ffba753eb1a57a54dad~mv2.jpg/v1/fill/w_861,h_211,al_c,lg_1,q_80,enc_avif,quality_auto/IMG_4553_edited_edited.jpg",
    "https://static.wixstatic.com/media/4b230e_d293c7490baa4cffbde69440ae6d43c6%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/4b230e_d293c7490baa4cffbde69440ae6d43c6%7Emv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/4b230e_d293c7490baa4cffbde69440ae6d43c6%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/4b230e_d293c7490baa4cffbde69440ae6d43c6%7Emv2.jpg",
  "description": "BC Co. LLC specializes in custom, handcrafted furniture design in the United States, creating small, simple pieces to one-of-a-kind custom-made items that last lifetimes.",
  "telephone": "+1-484-999-7838",
  "email": "brandoncarcellaco@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Palmyra",
    "addressRegion": "PA",
    "postalCode": "17078",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "Country",
      "name": "United States"
    }
  ],
  "foundingDate": "2024",
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "BC Co. LLC Services and Products",
    "itemListElement": [
      {
        "@type": "Service",
        "name": "Custom Furniture Design",
        "description": "Design and creation of custom furniture pieces tailored to your unique style and price point, from small simple items to one-of-a-kind custom-made pieces.",
        "provider": {
          "@id": "https://www.brandoncarcella.com/#localbusiness"
        }
      },
      {
        "@type": "Service",
        "name": "New Project Consultation",
        "description": "1-hour consultation to discuss a new custom furniture or cabinetry project.",
        "provider": {
          "@id": "https://www.brandoncarcella.com/#localbusiness"
        },
        "offers": {
          "@type": "Offer",
          "url": "https://www.brandoncarcella.com/book-online",
          "category": "Consultation"
        }
      },
      {
        "@type": "Service",
        "name": "Existing Project Meeting",
        "description": "30-minute meeting for existing projects.",
        "provider": {
          "@id": "https://www.brandoncarcella.com/#localbusiness"
        },
        "offers": {
          "@type": "Offer",
          "url": "https://www.brandoncarcella.com/book-online",
          "price": "0",
          "priceCurrency": "USD",
          "category": "Consultation"
        }
      }
    ]
  },
  "knowsAbout": [
    "custom furniture design",
    "handcrafted furniture",
    "artisan furniture",
    "cabinetry",
    "solid surface fabrication",
    "theatre set design",
    "local artisan furniture trends",
    "materials and craftsmanship"
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "\"Scudo\" Coffee Table",
      "description": "Small coffee table named for its distinctive shape, available with the shown base or a custom metal base.",
      "price": "450",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "url": "https://www.brandoncarcella.com/services-5"
    },
    {
      "@type": "Offer",
      "name": "\"Acero\" Maple Coffee Table",
      "description": "Maple coffee table sized to fit most homes, with multiple base options available.",
      "price": "600",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "url": "https://www.brandoncarcella.com/services-5"
    },
    {
      "@type": "Offer",
      "name": "BC Co. LLC Branded Merchandise",
      "description": "Collection of branded merchandise including apparel, drinkware, and accessories in customizable colors and sizes.",
      "url": "https://www.brandoncarcella.com/category/all-products"
    },
    {
      "@type": "Offer",
      "name": "BC Co. LLC eGift Card",
      "description": "Digital gift card for BC Co. LLC products and services.",
      "url": "https://www.brandoncarcella.com/gift-card",
      "priceCurrency": "USD",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "minPrice": 25,
        "maxPrice": 200,
        "priceCurrency": "USD"
      }
    }
  ],
  "faqPage": {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the current trends in local artisan furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Currently, there's a strong trend towards minimalist designs with natural finishes and sustainable materials. Customization and unique, handcrafted details are highly sought after."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
