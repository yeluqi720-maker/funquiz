/* Dependency-free interaction layer shared by style-pack templates.
   All interactions have visible focus states and honour reduced motion. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setNavState(toggle, open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function closeNav(toggle, header) {
    if (!toggle || !header) return;
    setNavState(toggle, false);
    header.removeAttribute("data-nav-open");
  }

  var toggles = document.querySelectorAll("[data-nav-toggle]");
  Array.prototype.forEach.call(toggles, function (toggle) {
    var controls = toggle.getAttribute("aria-controls");
    var header = toggle.closest(".site-header");
    if (!controls || !header) return;

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setNavState(toggle, !open);
      if (open) {
        header.removeAttribute("data-nav-open");
      } else {
        header.setAttribute("data-nav-open", "true");
      }
    });

    var nav = document.getElementById(controls);
    if (nav) {
      nav.addEventListener("click", function (event) {
        var target = event.target;
        if (target && target.closest && target.closest("a")) {
          closeNav(toggle, header);
        }
      });
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var openHeader = document.querySelector(".site-header[data-nav-open]");
    if (!openHeader) return;
    var toggle = openHeader.querySelector("[data-nav-toggle]");
    closeNav(toggle, openHeader);
    if (toggle) toggle.focus();
  });

  var tablists = document.querySelectorAll("[data-tabs]");
  Array.prototype.forEach.call(tablists, function (tablist) {
    var tabs = Array.prototype.slice.call(
      tablist.querySelectorAll('[role="tab"]')
    );

    function activate(index, focus) {
      tabs.forEach(function (tab, tabIndex) {
        var selected = tabIndex === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        var panelId = tab.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.hidden = !selected;
        if (selected && focus) tab.focus();
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(index, false);
      });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          next = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          next = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          next = 0;
        } else if (event.key === "End") {
          next = tabs.length - 1;
        }
        if (next === null) return;
        event.preventDefault();
        activate(next, true);
      });
    });

    if (tabs.length > 0) activate(0, false);
  });

  var demoForms = document.querySelectorAll("[data-demo-form]");
  Array.prototype.forEach.call(demoForms, function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector("[data-form-status]");
      if (!form.reportValidity()) return;
      if (status) {
        status.textContent =
          "Sample form only. No data was sent or stored.";
        status.hidden = false;
      }
    });
  });

  var progressBars = document.querySelectorAll("[data-reading-progress]");
  if (progressBars.length > 0) {
    var updateProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      Array.prototype.forEach.call(progressBars, function (bar) {
        bar.style.transform = "scaleX(" + value.toFixed(4) + ")";
      });
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  var revealItems = document.querySelectorAll(".reveal");
  if (reduceMotion || typeof IntersectionObserver !== "function") {
    Array.prototype.forEach.call(revealItems, function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    Array.prototype.forEach.call(revealItems, function (item) {
      observer.observe(item);
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
