(function () {
  "use strict";

  var STORAGE_KEY = "shikaree68-lang";
  var root = document.documentElement;
  var toggle = document.getElementById("lang-toggle");
  var year = document.getElementById("year");

  var TITLES = {
    ru: "Дмитрий Сычёв — C++-разработчик",
    en: "Dmitrii Sychev — C++ developer"
  };

  var DESCRIPTIONS = {
    ru: "Портфолио Дмитрия Сычёва: C++17/20, системное программное обеспечение, embedded и компьютерная графика.",
    en: "Portfolio of Dmitrii Sychev: C++17/20, systems software, embedded and computer graphics."
  };

  var description = document.querySelector('meta[name="description"]');

  function apply(lang) {
    var isRu = lang !== "en";

    root.lang = isRu ? "ru" : "en";
    document.title = isRu ? TITLES.ru : TITLES.en;
    if (description) {
      description.setAttribute("content", isRu ? DESCRIPTIONS.ru : DESCRIPTIONS.en);
    }

    var nodes = document.querySelectorAll("[data-ru][data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      node.textContent = isRu ? node.getAttribute("data-ru") : node.getAttribute("data-en");
    }

    var labelNodes = document.querySelectorAll("[data-ru-aria][data-en-aria]");
    for (var j = 0; j < labelNodes.length; j++) {
      var labelNode = labelNodes[j];
      labelNode.setAttribute(
        "aria-label",
        isRu ? labelNode.getAttribute("data-ru-aria") : labelNode.getAttribute("data-en-aria")
      );
    }

    if (toggle) {
      toggle.textContent = isRu ? "EN" : "RU";
      toggle.setAttribute("aria-label", isRu ? "Switch to English" : "Переключить на русский");
    }

    try {
      localStorage.setItem(STORAGE_KEY, isRu ? "ru" : "en");
    } catch (error) {
      /* localStorage may be unavailable in private mode */
    }
  }

  function initialLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "ru" || stored === "en") {
        return stored;
      }
    } catch (error) {
      /* ignore */
    }
    return (navigator.language || "ru").toLowerCase().indexOf("ru") === 0 ? "ru" : "en";
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(root.lang === "ru" ? "en" : "ru");
    });
  }

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  apply(initialLang());
})();
