(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#menu");

  if (btn && nav) {
    var label = btn.querySelector(".sr-only");

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (label) label.textContent = open ? "Fechar menu" : "Abrir menu";
      document.body.classList.toggle("nav-open", open);
    }

    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    var sections = document.querySelectorAll("main .section");
    sections.forEach(function (el) { el.classList.add("reveal"); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.12 });
    sections.forEach(function (el) { observer.observe(el); });
  }

  var igBlock = document.querySelector(".ig-block");
  if (igBlock) {
    function loadInstagramEmbeds() {
      if (document.querySelector("script[data-ig-embed]")) return;
      var script = document.createElement("script");
      script.async = true;
      script.src = "//www.instagram.com/embed.js";
      script.setAttribute("data-ig-embed", "");
      script.onload = function () {
        if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process();
      };
      document.body.appendChild(script);
    }
    if ("IntersectionObserver" in window) {
      var igObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          igObserver.disconnect();
          loadInstagramEmbeds();
        });
      }, { rootMargin: "240px 0px" });
      igObserver.observe(igBlock);
    } else {
      loadInstagramEmbeds();
    }
  }

  var floatBtn = document.querySelector(".wa-float");
  if (floatBtn) {
    var hero = document.querySelector(".hero, .page-hero");
    function syncFloat() {
      var show = true;
      if (hero) show = window.scrollY > hero.offsetHeight * 0.72;
      if (show) floatBtn.removeAttribute("hidden");
      else floatBtn.setAttribute("hidden", "");
    }
    syncFloat();
    window.addEventListener("scroll", syncFloat, { passive: true });
  }

  document.querySelectorAll("a[data-cta]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (typeof window.gtag !== "function") return;
      var place = link.getAttribute("data-cta") || "contato";
      var href = link.getAttribute("href") || "";
      if (href.indexOf("wa.me") !== -1 || href.indexOf("api.whatsapp.com") !== -1) {
        window.gtag("event", "whatsapp_click", {
          event_category: "contato",
          event_label: place
        });
        if (window.AW_CONVERSION_SEND_TO) {
          window.gtag("event", "conversion", { send_to: window.AW_CONVERSION_SEND_TO });
        }
      } else if (href.indexOf("tel:") === 0) {
        window.gtag("event", "phone_click", {
          event_category: "contato",
          event_label: place
        });
      } else if (place === "mapa") {
        window.gtag("event", "map_click", {
          event_category: "contato",
          event_label: place
        });
      }
    });
  });
})();

/*
TODO Rafaela: medição com GA4 e Google Ads.
Os IDs ficam só neste arquivo. Enquanto o bloco abaixo estiver em comentário,
o site não carrega cookie de rastreamento.

Antes de ativar:
1. Troque G-XXXXXXXX pelo ID do Google Analytics 4.
2. Troque AW-XXXXXXXX pelo ID da conta do Google Ads.
3. Troque AW-XXXXXXXX/YYYYYYYY pelo rótulo da conversão de clique no WhatsApp.
4. Atualize a página de Privacidade, dizendo quais cookies passam a existir.
5. O caminho mais cuidadoso com a LGPD é carregar a tag só depois do aceite.

Para ativar, apague este comentário em volta da função e da chamada.

function loadGtag() {
  var GA4 = "G-XXXXXXXX";
  var ADS = "AW-XXXXXXXX";
  window.AW_CONVERSION_SEND_TO = "AW-XXXXXXXX/YYYYYYYY";
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4);
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA4);
  window.gtag("config", ADS);
}
loadGtag();
*/
