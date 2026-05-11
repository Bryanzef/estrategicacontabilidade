(function () {
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-menu-toggle]");
  var drawer = document.querySelector("[data-mobile-drawer]");
  var backdrop = document.querySelector("[data-drawer-backdrop]");
  var drawerLinks = document.querySelectorAll("[data-drawer-link]");

  function setScrolled() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  function setDrawerOpen(open) {
    if (!drawer || !toggle) return;
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    var first = drawer.querySelector("a, button");
    if (open && first) first.focus();
  }

  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      setDrawerOpen(!drawer.classList.contains("is-open"));
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", function () {
      setDrawerOpen(false);
    });
  }

  drawerLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setDrawerOpen(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      setDrawerOpen(false);
      if (toggle) toggle.focus();
    }
  });

  window.addEventListener("scroll", setScrolled, { passive: true });
  setScrolled();
})();
