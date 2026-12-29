(function () {
  var T = {"ru": {"title": "Инженер-философия | Яков Фельдман", "text": "Инструменты для понимания и точных решений. Диалог, воспитание, выбор, стратегия.", "cta": "Подписаться на Telegram-канал", "nav": "Telegram-канал", "label": "Telegram-канал автора"}, "en": {"title": "Engineering Philosophy | Yakov Feldman", "text": "Tools for understanding and making informed decisions. Dialogue, education, choice and strategy.", "cta": "Follow the Telegram channel (in Russian)", "nav": "Telegram channel", "label": "Author's Telegram channel"}};
  var STORE = null;
  function lang() {
    if (STORE) {
      try { var s = localStorage.getItem(STORE); if (s) return s === "ru" ? "ru" : "en"; } catch (e) {}
      return "ru";
    }
    return /^en/i.test(document.documentElement.lang || "") ? "en" : "ru";
  }
  function apply() {
    var l = lang(), t = T[l];
    document.querySelectorAll("aside.tg-channel").forEach(function (b) {
      if (b.getAttribute("lang") === l) return;
      b.setAttribute("lang", l);
      b.setAttribute("aria-label", t.label);
      b.querySelector(".tg-channel__title strong").textContent = t.title;
      b.querySelector(".tg-channel__text").textContent = t.text;
      b.querySelector(".tg-channel__link").textContent = t.cta;
    });
    document.querySelectorAll("a.tg-nav").forEach(function (a) {
      a.textContent = t.nav;
      a.title = t.title;
    });
  }
  apply();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (STORE) document.addEventListener("click", function () { setTimeout(apply, 0); });
})();
