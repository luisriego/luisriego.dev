/* luisriego.dev — script único.
   Sin dependencias externas, sin eval/innerHTML, sin peticiones de red. */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;

  /* ---------- Año del pie ---------- */
  var yearEl = doc.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Menú móvil ---------- */
  var toggle = doc.querySelector(".nav-toggle");
  var nav = doc.getElementById("menu");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var label = toggle.querySelector(".sr-only");
      if (label) {
        label.textContent = open ? "Cerrar menú" : "Abrir menú";
      }
    });
    /* Cerrar al navegar por anclas */
    nav.addEventListener("click", function (ev) {
      var link = ev.target.closest("a");
      if (link && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Copiar email ---------- */
  var statusEl = doc.getElementById("copy-status");
  var EMAIL = "contacto@luisriego.dev";

  function setStatus(message) {
    if (statusEl) {
      statusEl.textContent = message;
    }
  }

  function fallbackCopy(text) {
    var temporary = doc.createElement("textarea");
    temporary.value = text;
    temporary.setAttribute("readonly", "");
    temporary.className = "sr-only";
    doc.body.appendChild(temporary);
    temporary.select();
    var copied = false;
    try {
      copied = doc.execCommand("copy");
    } catch (err) {
      copied = false;
    }
    temporary.remove();
    setStatus(copied ? "Dirección copiada: " + EMAIL : "No se pudo copiar. Selecciónala y cópiala manualmente.");
  }

  doc.querySelectorAll("[data-copy-email]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(EMAIL)
          .then(function () {
            setStatus("Dirección copiada: " + EMAIL);
          })
          .catch(function () {
            fallbackCopy(EMAIL);
          });
      } else {
        fallbackCopy(EMAIL);
      }
    });
  });

  /* ---------- Revelado al hacer scroll ----------
     Solo se Oculta el contenido si JS + IntersectionObserver + sin
     prefers-reduced-motion: sin JS todo queda visible siempre. */
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = doc.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || reducedMotion || items.length === 0) {
    return;
  }

  root.classList.add("js");

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  items.forEach(function (el) {
    io.observe(el);
  });
})();