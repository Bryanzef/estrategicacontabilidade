(function () {
  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function initAccordion() {
    var items = qsa("[data-accordion-item]");
    items.forEach(function (item) {
      var trigger = qs("[data-accordion-trigger]", item);
      var panel = qs("[data-accordion-panel]", item);
      if (!trigger || !panel) return;

      trigger.addEventListener("click", function () {
        var isOpen = item.classList.contains("is-active");

        items.forEach(function (other) {
          other.classList.remove("is-active");
          var t = qs("[data-accordion-trigger]", other);
          var p = qs("[data-accordion-panel]", other);
          if (t) t.setAttribute("aria-expanded", "false");
          if (p) p.classList.remove("is-open");
        });

        if (!isOpen) {
          item.classList.add("is-active");
          trigger.setAttribute("aria-expanded", "true");
          panel.classList.add("is-open");
        }
      });
    });
  }

  function initContactForm() {
    var form = qs("#form-contato");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = qs("#fc-nome", form);
      var email = qs("#fc-email", form);
      var msg = qs("#fc-mensagem", form);
      if (!nome || !email || !msg) return;

      var body =
        "Nome: " +
        nome.value.trim() +
        "\nE-mail: " +
        email.value.trim() +
        "\n\n" +
        msg.value.trim();

      var subject = encodeURIComponent("Contato pelo site — " + nome.value.trim());
      var bodyEnc = encodeURIComponent(body);
      window.location.href =
        "mailto:bruno@estrategicacont.com.br?subject=" + subject + "&body=" + bodyEnc;
    });
  }

  function boot() {
    initAccordion();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
