// Shared header, footer and product cards for every page.
(function () {
  var BRAND = "Dove Dollar";
  var NAV = [
    { href: "/", label: "Home" },
    { href: "/sheets", label: "Budget Sheets" },
    { href: "/app", label: "App" },
    { href: "/about", label: "About" },
    { href: "/support", label: "Support" },
  ];

  var path = location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/");
  if (path.length > 1) path = path.replace(/\/$/, "");

  function isActive(href) {
    if (href === "/") return path === "/" || path === "";
    return path === href || path.indexOf(href + "/") === 0;
  }

  function logo() {
    return (
      '<a class="brand" href="/" aria-label="' + BRAND + ' home">' +
      '<img class="brand-mark" src="/assets/brand/logo-96.png" alt="" width="38" height="38">' +
      '<span class="brand-name">' + BRAND + "</span></a>"
    );
  }

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="container header-inner">' + logo() +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span><span class="sr-only">Menu</span></button>' +
      '<nav id="site-nav" class="site-nav" aria-label="Main">' +
      NAV.map(function (n) {
        return '<a href="' + n.href + '"' + (isActive(n.href) ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
      }).join("") +
      '<a href="https://app.dovedollar.com">Sign in</a><a class="btn btn-small" href="/sheets">Shop sheets</a></nav></div>';

    var toggle = header.querySelector(".nav-toggle");
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container footer-grid">' +
      '<div class="footer-brand">' + logo() +
      "<p>Simple budgeting tools to help you understand your money and build better habits.</p></div>" +
      '<div><h4>Shop</h4><a href="/sheets">Budget sheets</a><a href="/app">Budget app</a><a href="https://app.dovedollar.com">Sign in to the app</a></div>' +
      '<div><h4>Help</h4><a href="/support">Support &amp; FAQ</a><a href="/support#contact">Contact</a><a href="/install">Put the app on your phone</a><a href="/about">About</a></div>' +
      '<div><h4>Legal</h4><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a><a href="/refunds">Refund Policy</a></div>' +
      '</div><div class="container footer-bottom"><span>&copy; ' + new Date().getFullYear() + " " + BRAND + '</span><span>Made for people who want money to feel simple.</span></div>';
  }

  // Product cards: <div data-product-cards></div> renders all four.
  var P = window.PRODUCTS || {};
  function price(p) {
    return '<span class="price">$' + p.price + "</span>" + (p.compareAt ? ' <s class="compare">$' + p.compareAt + "</s>" : "");
  }
  function buyButton(p, extraClass) {
    if (p.checkout) {
      return '<a class="btn ' + (extraClass || "") + '" href="' + p.checkout + '">Buy now &middot; $' + p.price + "</a>";
    }
    return '<button class="btn ' + (extraClass || "") + '" disabled title="Checkout is being set up">Coming soon</button>';
  }

  document.querySelectorAll("[data-product-cards]").forEach(function (el) {
    el.innerHTML = Object.keys(P).map(function (id) {
      var p = P[id];
      return (
        '<article class="product-card theme-' + p.color + (p.popular ? " is-popular" : "") + '">' +
        (p.popular ? '<span class="ribbon">Most popular</span>' : "") +
        (p.image
          ? '<div class="sheet-thumb has-image"><img src="' + p.image + '" alt="Preview of the ' + p.name + ' sheet" loading="lazy"></div>'
          : '<div class="sheet-thumb" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></div>') +
        '<span class="eyebrow">' + p.tier + "</span>" +
        "<h3>" + p.name + "</h3>" +
        '<p class="muted">' + p.tagline + "</p>" +
        '<div class="price-row">' + price(p) + "</div>" +
        '<ul class="checks">' + p.features.slice(0, 4).map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +
        '<a class="btn btn-ghost" href="/sheets/' + id + '">See details</a>' +
        "</article>"
      );
    }).join("");
  });

  // Product page: <main data-product="starter">
  var page = document.querySelector("[data-product]");
  if (page && P[page.dataset.product]) {
    var p = P[page.dataset.product];
    document.title = p.name + " | " + BRAND;
    page.querySelectorAll("[data-field]").forEach(function (el) {
      var f = el.dataset.field;
      if (f === "price") el.innerHTML = price(p);
      else if (f === "features") el.innerHTML = p.features.map(function (x) { return "<li>" + x + "</li>"; }).join("");
      else if (f === "buy") el.innerHTML = buyButton(p, "btn-large");
      else if (p[f] != null) el.textContent = p[f];
    });
    page.querySelectorAll("[data-theme-target]").forEach(function (el) { el.classList.add("theme-" + p.color); });

    // Slide gallery: one big image with arrows, plus clickable thumbnails.
    // Full-screen viewer: big slides, arrows, keyboard, swipe, and tap/click to zoom in.
    var lb = null;
    function openLightbox(shots, start, onChange) {
      if (!lb) {
        lb = document.createElement("div");
        lb.className = "lightbox";
        lb.setAttribute("role", "dialog");
        lb.setAttribute("aria-modal", "true");
        lb.setAttribute("aria-label", "Slide viewer");
        lb.innerHTML =
          '<div class="lb-top"><span class="lb-count"></span><span class="lb-hint"></span><button type="button" class="lb-close" aria-label="Close">&times;</button></div>' +
          '<div class="lb-stage"><img class="lb-img" alt=""></div>' +
          '<button type="button" class="lb-arrow lb-prev" aria-label="Previous slide">&#8249;</button>' +
          '<button type="button" class="lb-arrow lb-next" aria-label="Next slide">&#8250;</button>' +
          '<p class="lb-caption"></p>';
        document.body.appendChild(lb);
      }
      var stage = lb.querySelector(".lb-stage"), im = lb.querySelector(".lb-img");
      var cur = start, zoomed = false;
      var hint = lb.querySelector(".lb-hint");
      var touch = "ontouchstart" in window;
      function setZoom(on, cx, cy) {
        zoomed = on;
        lb.classList.toggle("zoomed", on);
        hint.textContent = on ? (touch ? "Drag to look around · tap to zoom out" : "Drag or scroll to look around · click to zoom out") : (touch ? "Tap the slide to zoom in" : "Click the slide to zoom in");
        if (on) {
          var fit = im.getBoundingClientRect();
          var w = Math.round(Math.min(Math.max(im.naturalWidth || 1600, fit.width * 1.4), fit.width * 2.2));
          var rx = cx != null ? (cx - fit.left) / fit.width : 0.5, ry = cy != null ? (cy - fit.top) / fit.height : 0.5;
          im.style.width = w + "px";
          void stage.offsetWidth;
          var h = w * (im.naturalHeight || 1200) / (im.naturalWidth || 1600);
          stage.scrollLeft = rx * w - stage.clientWidth / 2;
          stage.scrollTop = ry * h - stage.clientHeight / 2;
        } else { im.style.width = ""; stage.scrollTop = 0; stage.scrollLeft = 0; }
      }
      function go(i) {
        cur = (i + shots.length) % shots.length;
        im.src = shots[cur].src; im.alt = shots[cur].alt;
        lb.querySelector(".lb-count").textContent = cur + 1 + " / " + shots.length;
        lb.querySelector(".lb-caption").textContent = shots[cur].alt;
        setZoom(false);
        if (onChange) onChange(cur);
      }
      function close() {
        lb.classList.remove("open"); document.body.classList.remove("lb-lock");
        document.removeEventListener("keydown", onKey);
        lb.onclick = null;
      }
      function onKey(e) {
        if (e.key === "Escape") close();
        else if (e.key === "ArrowRight") go(cur + 1);
        else if (e.key === "ArrowLeft") go(cur - 1);
      }
      // Drag to pan when zoomed (mouse)
      var drag = null, moved = false;
      stage.onmousedown = function (e) { if (!zoomed) return; drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop }; moved = false; e.preventDefault(); };
      window.addEventListener("mousemove", function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true; stage.scrollLeft = drag.l - dx; stage.scrollTop = drag.t - dy; });
      window.addEventListener("mouseup", function () { drag = null; });
      im.onclick = function (e) { e.stopPropagation(); if (moved) { moved = false; return; } setZoom(!zoomed, e.clientX, e.clientY); };
      // Swipe between slides (only when not zoomed)
      var x0 = null;
      stage.ontouchstart = function (e) { x0 = zoomed || e.touches.length > 1 ? null : e.touches[0].clientX; };
      stage.ontouchend = function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); };
      lb.querySelector(".lb-prev").onclick = function (e) { e.stopPropagation(); go(cur - 1); };
      lb.querySelector(".lb-next").onclick = function (e) { e.stopPropagation(); go(cur + 1); };
      lb.querySelector(".lb-close").onclick = close;
      lb.onclick = function (e) { if (e.target === lb || e.target === stage) close(); };
      lb.querySelector(".lb-prev").style.display = lb.querySelector(".lb-next").style.display = shots.length > 1 ? "" : "none";
      document.addEventListener("keydown", onKey);
      lb.classList.add("open"); document.body.classList.add("lb-lock");
      go(start);
      lb.querySelector(".lb-close").focus();
    }

    function renderGallery(el, shots) {
      if (!shots.length) return;
      var cur = 0;
      el.classList.add("theme-" + p.color);
      el.innerHTML =
        '<div class="gallery-stage"><img class="gallery-img" src="' + shots[0].src + '" alt="' + shots[0].alt + '" title="Click to enlarge">' +
        '<button type="button" class="gallery-enlarge" aria-label="View full screen">&#x2922; Enlarge</button>' +
        (shots.length > 1
          ? '<button type="button" class="gallery-arrow prev" aria-label="Previous slide">&#8249;</button>' +
            '<button type="button" class="gallery-arrow next" aria-label="Next slide">&#8250;</button>' +
            '<span class="gallery-count">1 / ' + shots.length + "</span>"
          : "") +
        "</div>" +
        (shots.length > 1
          ? '<div class="gallery-thumbs">' + shots.map(function (s, i) {
              return '<button type="button"' + (i === 0 ? ' aria-current="true"' : "") + ' data-i="' + i + '"><img src="' + s.src + '" alt="" loading="lazy"><span class="sr-only">Show slide ' + (i + 1) + "</span></button>";
            }).join("") + "</div>"
          : "");
      var img = el.querySelector(".gallery-img");
      var count = el.querySelector(".gallery-count");
      var thumbs = el.querySelectorAll(".gallery-thumbs button");
      function show(i) {
        cur = (i + shots.length) % shots.length;
        img.src = shots[cur].src; img.alt = shots[cur].alt;
        if (count) count.textContent = cur + 1 + " / " + shots.length;
        thumbs.forEach(function (t, k) { if (k === cur) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current"); });
        if (thumbs[cur] && thumbs[cur].scrollIntoView) thumbs[cur].scrollIntoView({ block: "nearest", inline: "nearest" });
      }
      thumbs.forEach(function (b) { b.addEventListener("click", function () { show(+b.dataset.i); }); });
      function enlarge() { openLightbox(shots, cur, show); }
      img.addEventListener("click", enlarge);
      el.querySelector(".gallery-enlarge").addEventListener("click", enlarge);
      var prev = el.querySelector(".prev"), next = el.querySelector(".next");
      if (prev) prev.addEventListener("click", function () { show(cur - 1); });
      if (next) next.addEventListener("click", function () { show(cur + 1); });
      // Swipe on phones
      var x0 = null;
      img.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      img.addEventListener("touchend", function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      });
    }
    var galleries = page.querySelectorAll("[data-gallery]");
    galleries.forEach(function (el) { renderGallery(el, p.gallery || []); });

    // Style picker (for products sold in more than one style)
    var picker = page.querySelector("[data-style-picker]");
    if (picker && p.styles && p.styles.length) {
      var wanted = new URLSearchParams(location.search).get("style");
      var chosen = p.styles.filter(function (s) { return s.id === wanted; })[0] || p.styles[0];
      picker.innerHTML =
        '<p class="picker-label">Choose your style</p><div class="style-options" role="radiogroup" aria-label="Style">' +
        p.styles.map(function (s) {
          return '<button type="button" role="radio" class="style-option" data-style="' + s.id + '">' +
            '<span class="swatch" style="background:linear-gradient(135deg,' + s.swatch[0] + " 50%," + s.swatch[1] + ' 50%)"></span>' +
            "<span><b>" + s.name + "</b><small>" + s.note + "</small></span></button>";
        }).join("") + "</div>";
      var buyEl = page.querySelector('[data-field="buy"]');
      function choose(st) {
        chosen = st;
        picker.querySelectorAll(".style-option").forEach(function (b) {
          b.setAttribute("aria-checked", b.dataset.style === st.id ? "true" : "false");
        });
        galleries.forEach(function (el) { renderGallery(el, st.gallery); });
        if (buyEl) buyEl.innerHTML = buyButton({ price: p.price, checkout: st.checkout }, "btn-large");
        var u = new URL(location.href); u.searchParams.set("style", st.id); history.replaceState(null, "", u);
      }
      picker.querySelectorAll(".style-option").forEach(function (b) {
        b.addEventListener("click", function () {
          choose(p.styles.filter(function (s) { return s.id === b.dataset.style; })[0]);
        });
      });
      choose(chosen);
    }
  }

  // Email signup: saved to our list (worker.ts -> Resend) with a welcome email.
  document.querySelectorAll("form[data-signup]").forEach(function (form) {
    var hp = document.createElement("input");
    hp.type = "text"; hp.name = "company"; hp.tabIndex = -1; hp.autocomplete = "off";
    hp.setAttribute("aria-hidden", "true");
    hp.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";
    form.appendChild(hp);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]'), btn = form.querySelector("button");
      var note = form.querySelector(".form-error");
      if (!note) { note = document.createElement("p"); note.className = "form-note form-error"; note.setAttribute("role", "alert"); form.appendChild(note); }
      note.textContent = "";
      btn.disabled = true; var label = btn.textContent; btn.textContent = "Signing you up…";
      fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: input.value, company: hp.value }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (res.ok && res.d.ok) {
            form.innerHTML = res.d.already
              ? '<p class="form-note">You’re already on the list. Thanks for being here! 🕊️</p>'
              : '<p class="form-note">You’re on the list! Check your inbox for a welcome email. 🕊️</p>';
          } else {
            note.textContent = res.d.error || "Something went wrong. Please try again.";
            btn.disabled = false; btn.textContent = label;
          }
        })
        .catch(function () { note.textContent = "Couldn’t connect. Check your internet and try again."; btn.disabled = false; btn.textContent = label; });
    });
  });
})();
