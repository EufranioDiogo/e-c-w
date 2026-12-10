/* ===== extras.js — load AFTER script.js ===== */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EVENT = {
    title: "Casamento de Amaro & Jane",
    date: "20261226", next: "20261227",   // dia inteiro (local ainda por definir)
    place: "Luanda, Angola",
    desc: "Convite formal a seguir. " + location.origin + location.pathname
  };

  /* Toast */
  const toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status");
  document.body.append(toast);
  let tt;
  const say = (m) => { toast.textContent = m; toast.classList.add("is-on");
    clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("is-on"), 2600); };

  /* 1. Personalized links use ?g=<encoded-name>; legacy ?c= links still work. */
  const params = new URLSearchParams(location.search);
  const guestToken = params.get("g");
  let guests = params.getAll("c").map((name) => name.trim()).filter(Boolean).join(", ");
  if (guestToken) {
    try {
      const base64 = guestToken.replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
      const bytes = Uint8Array.from(atob(padded), (character) =>
        character.charCodeAt(0),
      );
      guests = new TextDecoder().decode(bytes);
    } catch (error) {
      console.error("Não foi possível ler o nome deste convite.", error);
      guests = "";
    }
  }
  guests = guests.trim().slice(0, 120);
  const partySize = Number.parseInt(params.get("guests"), 10);
  const table = (params.get("mesa") || "").trim().slice(0, 40);

  const confirmedGuest = window.AMARO_JANE_GUESTS?.find(
    (guest) => guest.name === guests,
  );
  if (confirmedGuest?.confirmed === true) {
    document.getElementById("checkinGuestName").textContent =
      confirmedGuest.name;
    document.getElementById("checkinParty").textContent =
      `Este convite é válido para ${confirmedGuest.party} ${
        confirmedGuest.party === 1 ? "pessoa" : "pessoas"
      }.`;
    const confirmedTable = confirmedGuest.table;
    if (confirmedTable) {
      const tableElement = document.getElementById("checkinTable");
      tableElement.textContent = confirmedTable;
      tableElement.hidden = false;
    }
    document.getElementById("cover").hidden = true;
    document.getElementById("invite").hidden = true;
    document.getElementById("checkinInvite").hidden = false;
    document.getElementById("musicBtn").hidden = true;
    document.body.classList.remove("is-locked");
    document.title = `Convite oficial para ${confirmedGuest.name} · Amaro & Jane`;
    return;
  }

  if (guests) {
    $("#heroGuestName").textContent = guests;
    const n = $("#guestName"); if (n) n.value = guests;
  } else {
    $("#heroGuestLabel").hidden = true;
    $("#heroGuestName").hidden = true;
  }
  if (table) {
    $("#heroTableName").textContent = table;
    $("#heroTable").hidden = false;
  }
  if (guests || table) {
    $("#heroGuest").hidden = false;
  }
  $("#openBtn").addEventListener("click", () => navigator.vibrate?.(14));

  /* 2. Barra de progresso */
  const bar = document.createElement("div"); bar.className = "progress";
  document.body.append(bar);
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.scale = (h > 0 ? Math.min(scrollY / h, 1) : 0) + " 1";
      tick = false;
    });
  }, { passive: true });

  /* 3. Adicionar ao calendário + partilhar */
  const ics = () => [
    "BEGIN:VCALENDAR","VERSION:2.0",    "PRODID:-//AJ//O-Nosso-Casamento//PT","BEGIN:VEVENT",
    "UID:aj-2026-12-26@casamento",
    "DTSTAMP:" + new Date().toISOString().replace(/[-:]|\.\d{3}/g, ""),
    "DTSTART;VALUE=DATE:" + EVENT.date, "DTEND;VALUE=DATE:" + EVENT.next,
    "SUMMARY:" + EVENT.title, "LOCATION:" + EVENT.place,
    "DESCRIPTION:" + EVENT.desc,
    "BEGIN:VALARM","TRIGGER:-P7D","ACTION:DISPLAY","DESCRIPTION:Falta 1 semana","END:VALARM",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");

  /*const box = document.createElement("div");
  box.className = "actions";
  box.innerHTML = '<p class="actions__title">Guarde esta data</p>' +
    '<button class="btn btn--solid" id="addIcs" type="button">Adicionar ao calendário</button>' +
    '<a class="btn btn--ghost" id="addGoogle" target="_blank" rel="noopener">Google Agenda</a>';
  const cd = $("#countdownDone"); cd?.after(box);*/
  const googleButton = $("#addGoogle");
  if (googleButton) {
    googleButton.href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(EVENT.title) + "&dates=" + EVENT.date + "/" + EVENT.next +
      "&location=" + encodeURIComponent(EVENT.place) + "&details=" + encodeURIComponent(EVENT.desc);
  }
  const calendarButton = $("#addIcs");
  if (calendarButton) {
    calendarButton.addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics()], { type: "text/calendar" }));
      a.download = "casamento-Amaro-e-Jane.ics"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      say("Data guardada no seu calendário");
    });
  }
  const shareButton = $("#shareBtn");
  if (shareButton) {
    shareButton.addEventListener("click", async () => {
      const url = location.origin + location.pathname;
      try {
        if (navigator.share) await navigator.share({ title: document.title, text: "O nosso casamento: Amaro & Jane · 26 de dezembro de 2026", url });
        else { await navigator.clipboard.writeText(url); say("Ligação copiada"); }
      } catch {}
    });
  }

  /* 4. Nº de pessoas no RSVP (entra na mensagem de WhatsApp) */
  const form = $("#rsvpForm"), area = $("#guestMsg");
  if (form && area) {
    const row = document.createElement("div");
    row.className = "party";
    row.innerHTML = '<span class="party__lbl" id="partyLbl">Quantas pessoas</span>' +
      '<div class="party__ctl" role="group" aria-labelledby="partyLbl">' +
      '<button type="button" aria-label="Menos uma pessoa">−</button>' +
      '<output class="party__n" aria-live="polite">1</output>' +
      '<button type="button" aria-label="Mais uma pessoa">+</button></div>';
    $(".choice", form).after(row);
    const out = $(".party__n", row), [minus, plus] = row.querySelectorAll("button");
    let n = partySize === 2 ? 2 : 1;
    const set = (v) => { n = Math.max(1, Math.min(2, v)); out.textContent = n; };
    out.textContent = n;
    minus.onclick = () => set(n - 1); plus.onclick = () => set(n + 1);
    // capture: corre antes do handler original e acrescenta a contagem à mensagem
    form.addEventListener("submit", () => {
      const yes = $('[data-choice="yes"]', form).getAttribute("aria-pressed") === "true";
      if (yes && n > 1 && !/Seremos \d+/.test(area.value))
        area.value = `` + (area.value ? "\n" + area.value : "");
      if (yes && !reduce) burst(form.getBoundingClientRect());
    }, true);
  }

  /* 5. Pétalas ao confirmar presença */
  function burst(r) {
    const x0 = r.left + r.width / 2, y0 = r.bottom - 40;
    for (let i = 0; i < 26; i++) {
      const p = document.createElement("i"); p.className = "burst";
      p.style.left = x0 + "px"; p.style.top = y0 + "px";
      document.body.append(p);
      const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, d = 120 + Math.random() * 200;
      p.animate([
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 90}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }
      ], { duration: 1400 + Math.random() * 900, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }
})();