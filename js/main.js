(() => {
  "use strict";

  const cfg = window.ORVIX_CONFIG;
  if (!cfg) {
    console.error("No se pudo cargar js/config.js");
    return;
  }

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const setText = (sel, value) =>
    $$(sel).forEach((el) => (el.textContent = value));

  const name = cfg.business.name;
  setText("[data-business-name]", name);
  setText("[data-slogan]", cfg.business.slogan);
  setText("[data-business-description]", cfg.business.description);
  setText("[data-about-copy]", cfg.business.about);
  setText(
    "[data-location-line]",
    `${cfg.business.city} · ${cfg.business.state}`
  );
  setText(
    "[data-address]",
    `${cfg.business.address}, ${cfg.business.city}, ${cfg.business.state}, ${cfg.business.country}`
  );
  setText("[data-hours]", `${cfg.business.openDays} · ${cfg.business.hours}`);
  setText("[data-footer-description]", cfg.business.description);
  setText("[data-year]", new Date().getFullYear());

  $$('[data-logo]').forEach((img) => {
    img.src = cfg.business.logo;
    img.onerror = () => img.remove();
  });

  const hero = $("[data-hero]");
  hero.src = cfg.visual.heroImage;
  $("[data-about-image]").src = cfg.visual.aboutImage;

  const barber = cfg.business.barbers[0];
  $("[data-barber-name]").textContent = barber.name;
  $("[data-barber-bio]").textContent = barber.bio;
  $("[data-barber-image]").src = barber.image;

  const map = $("[data-map-link]");
  map.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cfg.business.mapQuery)}`;

  const serviceCard = (service, compact = false) => `<article class="${compact ? "booking-service" : "service-card reveal"}" data-service-card="${service.id}"><img loading="lazy" src="${service.image}" alt="${service.name}" class="service-photo"><div class="service-card-content"><div class="service-title-row"><h3>${service.name}</h3><span class="service-price">${service.price}</span></div><p>${service.description}</p><div class="service-meta"><span>${service.duration}</span><button class="service-book" data-book-service="${service.id}"><span>Reservar</span><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3"/></svg></button></div></div></article>`;
  const services = cfg.services.filter((s) => s.active);

  $("[data-services]").innerHTML = services.map((service) => serviceCard(service)).join("");
  $("[data-booking-list]").innerHTML = services
    .map((service) => serviceCard(service, true))
    .join("");

  const socialIcons = {
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.4c-.8-.1-1.8-.2-3-.2-3 0-5 1.8-5 5.2V9H7v4h3v8z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3c.3 2.4 1.7 3.8 4 4v3.4a9 9 0 0 1-4-1.3v6.3a6.2 6.2 0 1 1-6.2-6.2c.5 0 1 .1 1.5.2v3.6a2.8 2.8 0 1 0 1.3 2.4V3z"/></svg>'
  };

  const socials = Object.entries(cfg.business.social)
    .map(
      ([platform, href]) =>
        `<a href="${href}" ${href.startsWith("#pendiente") ? 'data-pending="true" aria-label="' + platform + ' (pendiente de configurar)"' : 'target="_blank" rel="noopener"'}>${socialIcons[platform] || ""}<span>${platform}<small>${href.startsWith("#pendiente") ? "Pendiente de configurar" : "Visitar perfil"}</small></span></a>`
    )
    .join("");
  $("[data-social-links]").innerHTML = socials;

  $$('[data-pending]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      alert(
        `El enlace de ${a.textContent.split(" ·")[0]} está pendiente de configurar en js/config.js.`
      );
    })
  );

  const dialog = $(".booking-dialog");
  const list = $("[data-booking-list]");
  const panel = $("[data-calendar-panel]");
  const frameWrap = $("[data-calendar-frame]");
  const placeholder = $("[data-calendar-placeholder]");
  const bookingTitle = $("#booking-title");
  const selectedMeta = $("[data-selected-meta]");

  const openBooking = (id) => {
    if (!dialog.open) dialog.showModal();
    if (id) showCalendar(id);
    else showServices();
  };

  const showServices = () => {
    list.hidden = false;
    panel.hidden = true;
    frameWrap.replaceChildren();
    bookingTitle.textContent = "Elige un servicio";
    selectedMeta.hidden = true;
    selectedMeta.textContent = "";
  };

  const showCalendar = (id) => {
    const service = services.find((s) => s.id === id);
    if (!service) return;

    list.hidden = true;
    panel.hidden = false;
    bookingTitle.textContent = service.name;
    selectedMeta.textContent = `${service.price} · ${service.duration}`;
    selectedMeta.hidden = false;

    const url = cfg.calendars[service.calendar];
    frameWrap.replaceChildren();

    if (!url) {
      placeholder.hidden = false;
      placeholder.textContent = `El calendario para “${service.name}” está pendiente de configuración. Añade su URL en ORVIX_CONFIG.calendars.${service.calendar} dentro de js/config.js.`;
      return;
    }

    placeholder.hidden = true;

    const iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.title = `Reservar ${service.name}`;
    iframe.allow = "payment";
    iframe.loading = "eager";
    iframe.scrolling = "no";
    iframe.className = "booking-iframe";
    iframe.style.cssText = "width:100%;border:none;overflow:hidden;";

    if (url.includes("digitalownersystem.com/widget/booking/ABnZCgiSaWrDCBINEomD")) {
      iframe.id = "IX2e1DV1kCtwpX1HVgf9_1797497796953";
    }

    frameWrap.append(iframe);
    loadBookingEmbed();
  };

  let embedLoaded = false;
  function loadBookingEmbed() {
    if (embedLoaded) return;
    embedLoaded = true;

    const script = document.createElement("script");
    script.src = "https://link.digitalownersystem.com/js/form_embed.js";
    script.type = "text/javascript";
    script.async = true;
    document.body.append(script);
  }

  $$('[data-open-booking]').forEach((b) =>
    b.addEventListener("click", () => openBooking())
  );

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-book-service]");
    if (btn) openBooking(btn.dataset.bookService);
  });

  $("[data-back-services]").addEventListener("click", showServices);
  $(".dialog-close").addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    frameWrap.replaceChildren();
    showServices();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dialog.open) dialog.close();
  });

  let chatStateTimer = 0;
  let chatWasActive = false;
  let chatLoadPending = false;
  const chatClose = $("[data-chat-close]");

  const positionChatClose = () => {
    const host = document.querySelector("chat-widget");
    if (!host) return;

    const bounds = host.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    chatClose.style.top = `${bounds.top + 12}px`;
    chatClose.style.left = `${bounds.right - 50}px`;
  };

  const placeChatWidget = () => {
    const host = document.querySelector("chat-widget");
    if (host) host.classList.add("orvix-lead-chat");
    if (document.body.classList.contains("chat-open")) positionChatClose();
  };

  placeChatWidget();
  new MutationObserver(placeChatWidget).observe(document.body, {
    childList: true,
    subtree: true
  });

  const trackChatState = () => {
    window.clearInterval(chatStateTimer);
    chatWasActive = false;
    let checks = 0;

    chatStateTimer = window.setInterval(() => {
      const api = window.leadConnector?.chatWidget;
      if (api?.isActive?.()) {
        chatWasActive = true;
        positionChatClose();
        chatClose.hidden = false;
      }
      else if (chatWasActive || ++checks > 30) {
        document.body.classList.remove("chat-open");
        chatClose.hidden = true;
        window.clearInterval(chatStateTimer);
      }
    }, 400);
  };

  const chatOpen = () => {
    document.body.classList.add("chat-open");
    placeChatWidget();

    if (window.leadConnector?.chatWidget?.openWidget) {
      window.leadConnector.chatWidget.openWidget();
      trackChatState();
      return;
    }

    if (chatLoadPending) return;
    chatLoadPending = true;
    let opened = false;

    const openWhenReady = () => {
      const api = window.leadConnector?.chatWidget;
      if (opened || !api?.openWidget) return;

      opened = true;
      chatLoadPending = false;
      placeChatWidget();
      api.openWidget();
      trackChatState();
    };

    window.addEventListener("LC_chatWidgetLoaded", openWhenReady, {
      once: true
    });

    const script = document.createElement("script");
    script.src = cfg.chatbot.loaderUrl;
    script.dataset.resourcesUrl = cfg.chatbot.resourcesUrl;
    script.dataset.widgetId = cfg.chatbot.widgetId;
    script.async = true;
    script.onerror = () => {
      chatLoadPending = false;
      document.body.classList.remove("chat-open");
      console.error("No se pudo cargar el chat de LeadConnector.");
    };
    script.onload = () => window.setTimeout(openWhenReady, 400);
    document.body.append(script);
  };

  $$('[data-chat-open]').forEach((b) =>
    b.addEventListener("click", chatOpen)
  );

  chatClose.addEventListener("click", () => {
    window.leadConnector?.chatWidget?.closeWidget?.();
    document.body.classList.remove("chat-open");
    chatClose.hidden = true;
    window.clearInterval(chatStateTimer);
  });

  window.addEventListener("resize", positionChatClose);

  const menuToggle = $(".menu-toggle");
  const nav = $(".main-nav");

  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
    document.body.classList.toggle("menu-open", !expanded);
  });

  nav.querySelectorAll("a,button").forEach((el) =>
    el.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    })
  );

  const observer = new IntersectionObserver(
    entries =>
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: .12 }
  );

  $$(".reveal").forEach((element) => observer.observe(element));
})();
