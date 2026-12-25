(() => {
  "use strict";

  // Use messageType: "amaro-parents" or "jane-parents" for the parents' invite.
  // Replace Jane's parent-name placeholders below before assigning that type.
  // Set confirmed: true for a yes reply; use rsvpStatus: "declined" for a no.
  // Add a table property (for example, "Mesa 1") when seating is assigned.
  window.AMARO_JANE_GUESTS = [
    { name: "Silva Paulo e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Leão Afonso e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Afonso Paca e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Paiva Lutumba e Esposa", party: 2 },
    { name: "Marta David", party: 1, messageType: "amaro-parents" },
    { name: "Paulo e Esposa", party: 2 },
    { name: "Anastácio e Esposa", party: 2, confirmed: true },
    { name: "Engracia e Mafuta", party: 2 },
    { name: "Alegriano Lelé", party: 1 },
    { name: "Fernando Túbila e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Carlito Kinanga e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "António Kololo e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Castro Kembila e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "José Samuel e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Jeremias Bernardo", party: 1, messageType: "amaro-parents" },
    { name: "André Sanda e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "David Quissamba e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Pedro Francisco e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Paulo Adriano e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Mário Bento e Esposa", party: 2, messageType: "amaro-parents" },
    { name: "Tomás Lutchamissa", party: 1, messageType: "amaro-parents" },
    { name: "Manuel Tomás", party: 1, messageType: "amaro-parents" },
    { name: "Marcolino Mabanda", party: 1, messageType: "amaro-parents" },
    { name: "Malaquias e esposa", party: 2, messageType: "jane-parents" },
    { name: "Ângela", party: 1, messageType: "jane-parents" },
    { name: "Carlito e esposa", party: 2, messageType: "jane-parents" },
    { name: "Quito e esposa", party: 2, messageType: "jane-parents" },
    { name: "Wilson e esposa", party: 2, messageType: "jane-parents" },
    { name: "Jojô e esposa", party: 2, messageType: "jane-parents" },
    { name: "Marussa e Aida", party: 2, confirmed: true },
    { name: "Márcio e esposa", party: 2, confirmed: true },
    { name: "Lucia e Barona", party: 2 },
    { name: "Agostinho e esposa", party: 2, confirmed: true },
    { name: "Osvaldo e esposa", party: 2 },
    { name: "Gilssandro e esposa", party: 2, confirmed: true },
    { name: "Dina", party: 1 },
    { name: "Maninha", party: 1 },
    { name: "Analtina", party: 1, confirmed: true },
    { name: "Juelma", party: 1, confirmed: true },
    { name: "Alberto e esposa", party: 2, messageType: "jane-parents", confirmed: true },
    { name: "Mira e esposo", party: 2, messageType: "jane-parents" },
    { name: "Jane e esposo", party: 2 },
    { name: "Rafael e esposa", party: 2, messageType: "jane-parents" },
    { name: "Emília e acompanhante", party: 2, messageType: "jane-parents", confirmed: true },
    { name: "Liliane e esposo", party: 2, confirmed: true },
    { name: "Aida e esposo", party: 2, messageType: "jane-parents" },
    { name: "Alcides e esposa", party: 2, messageType: "jane-parents" },
    { name: "Tamara", party: 1, confirmed: true },
    { name: "Sany e acompanhante", party: 2, messageType: "jane-parents" },
    { name: "Vinicius e Cátia", party: 2, confirmed: true },
    { name: "Teté e São", party: 2, messageType: "jane-parents" },
    { name: "Bebucha e Ceu", party: 2, messageType: "jane-parents" },
    { name: "Amélia e Santa", party: 2, messageType: "jane-parents" },
    { name: "São e Sambita", party: 2, messageType: "jane-parents" },
    { name: "Márcio", party: 1, messageType: "jane-parents" },
    { name: "Hermifânia", party: 1, confirmed: true },
    { name: "Tílcia e Esposo", party: 2 },
    { name: "Dawton e Esposa", party: 2 },
    { name: "Marcelina (Fofa)", party: 1, confirmed: true },
    { name: "Tumba Germana", party: 1, confirmed: true },
    { name: "Wilson da Silva e noiva", party: 2 },
    { name: "Edith José", party: 1 },
    { name: "Arnaldo e Esposa", party: 2, confirmed: true },
    { name: "Felizardo e Esposa", party: 2, confirmed: true },
    { name: "Tiago", party: 1, confirmed: true },
    { name: "Hilário e noiva", party: 2 },
    { name: "Lundioco e Esposa", party: 2, confirmed: true },
    { name: "Florência", party: 1, confirmed: true },
    { name: "Jakson e Yola", party: 2 },
    { name: "Júlio Jorge", party: 1, messageType: "amaro-parents" },
    { name: "Bia", party: 1 },
    { name: "Anatólio e Esposa", party: 2, confirmed: true },
    { name: "Carlos de Fátima e Esposa", party: 2 },
    { name: "Pascoal Bumba", party: 1 },
    { name: "Eufrides e Acompanhante", party: 2 },
    { name: "Vânia Alberto", party: 1, confirmed: true },
    { name: "Anthony e Failo", party: 2 },
    { name: "Zacarias e Dadinho", party: 2 },
    { name: "Délcio e Edivaldo", party: 2 },
    { name: "Clécio e Esperança", party: 2 },
    { name: "Ruth e Joice", party: 2, confirmed: true },
    { name: "Ivone e Felícia", party: 2 },
    { name: "Heitor e Ismane", party: 2 },
    { name: "Raimundo Bernardo", party: 1, confirmed: true },
    { name: "Sandra Cambamba", party: 1, confirmed: true },
    { name: "Leo e Meury", party: 2 },
    { name: "Jones e Mauro", party: 2 },
    { name: "Helena e esposo", party: 2 },
    { name: "Miranda e esposa", party: 2 },
    { name: "Matufuene Massocolo", party: 1, confirmed: true },
    { name: "Maludi José", party: 1 },
    { name: "Eduardo e Esposa", party: 2 },
    { name: "Geovany", party: 1 },
    { name: "Mona", party: 1 },
    { name: "Dorivaldo", party: 1 },
    { name: "Jonato e Esposa", party: 2 },
  ].map((guest) => ({
    ...guest,
    confirmed: guest.confirmed === true,
    rsvpStatus:
      guest.rsvpStatus === "declined"
        ? "declined"
        : guest.confirmed
          ? "confirmed"
          : "pending",
  }));

  const guests = window.AMARO_JANE_GUESTS;
  const guestGrid = document.getElementById("guest-grid");
  if (!guestGrid) return;

  const parentFilter = new URLSearchParams(window.location.search).get("pais");
  const parentMessageTypes = {
    amaro: ["amaro-parents"],
    jane: ["jane-parents"],
    true: ["amaro-parents", "jane-parents"],
  }[parentFilter];
  const parentFilterLabel = {
    amaro: "Convites dos pais do Amaro",
    jane: "Convites dos pais da Jane",
    true: "Convites dos pais",
  }[parentFilter];
  const listedGuests = guests
    .map((guest, index) => ({ guest, index }))
    .filter(
      ({ guest }) =>
        !parentMessageTypes || parentMessageTypes.includes(guest.messageType),
    );

  const searchInput = document.getElementById("guest-search");
  const statusFilter = document.getElementById("guest-status-filter");
  const recordCount = document.getElementById("guest-record-count");
  const personCount = document.getElementById("guest-person-count");
  const listStatus = document.getElementById("list-status");
  const emptyState = document.getElementById("empty-state");
  const toast = document.getElementById("copy-toast");
  let toastTimeout;

  recordCount.textContent = String(listedGuests.length);
  personCount.textContent = String(
    listedGuests.reduce((total, { guest }) => total + guest.party, 0),
  );
  const confirmationTotals = listedGuests.reduce(
    (totals, { guest }) => {
      totals[guest.rsvpStatus].invites += 1;
      totals[guest.rsvpStatus].people += guest.party;
      return totals;
    },
    {
      confirmed: { invites: 0, people: 0 },
      pending: { invites: 0, people: 0 },
      declined: { invites: 0, people: 0 },
    },
  );
  const totalInvites = listedGuests.length;

  function updateConfirmationCard(status, peopleDescription) {
    const totals = confirmationTotals[status];
    const percentage = totalInvites
      ? Math.round((totals.invites / totalInvites) * 100)
      : 0;
    const peopleLabel = totals.people === 1 ? "pessoa" : "pessoas";

    document.getElementById(`${status}-invite-count`).textContent =
      String(totals.invites);
    document.getElementById(`${status}-invite-percentage`).textContent =
      `${percentage}%`;
    document.getElementById(`${status}-people-count`).textContent =
      `${totals.people} ${peopleLabel} ${peopleDescription}`;
    document.getElementById(`${status}-invite-meter`).style.width =
      `${percentage}%`;
  }

  updateConfirmationCard("confirmed", "confirmadas");
  updateConfirmationCard("pending", "aguardam resposta");
  updateConfirmationCard("declined", "indisponíveis");

  function makeCard(guest, index) {
    const card = document.createElement("article");
    card.className = "guest-card";

    const details = document.createElement("div");
    details.className = "guest-details";

    const name = document.createElement("strong");
    name.className = "guest-name";
    name.textContent = guest.name;

    const party = document.createElement("span");
    party.className = "guest-party";
    party.textContent = `${guest.party} ${guest.party === 1 ? "pessoa" : "pessoas"} · convite ${String(index + 1).padStart(2, "0")}${guest.table ? ` · Mesa ${guest.table}` : ""
      }`;

    const status = document.createElement("span");
    status.className = `guest-status guest-status--${guest.rsvpStatus}`;
    status.textContent = {
      confirmed: "Confirmado",
      declined: "Não poderá estar",
      pending: "Pendente",
    }[guest.rsvpStatus];

    const button = document.createElement("button");
    button.className = "copy-button";
    button.type = "button";
    button.setAttribute("aria-label", `Copiar convite para ${guest.name}`);
    button.innerHTML =
      '<svg class="copy-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1.5"></rect><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"></path></svg><span>Copiar convite</span>';
    button.addEventListener("click", () => copyInvitation(guest, button));

    details.append(name, party, status);
    card.append(details, button);
    return card;
  }

  function renderGuests() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase("pt");
    const selectedStatus = statusFilter.value;
    const matches = listedGuests
      .filter(
        ({ guest }) =>
          guest.name.toLocaleLowerCase("pt").includes(searchTerm) &&
          (selectedStatus === "all" || guest.rsvpStatus === selectedStatus),
      );

    guestGrid.replaceChildren(
      ...matches.map(({ guest, index }) => makeCard(guest, index)),
    );
    emptyState.hidden = matches.length > 0;
    const resultLabel = matches.length === 1 ? "convidado" : "convidados";
    listStatus.textContent = `${matches.length} ${resultLabel}${parentFilterLabel ? ` · ${parentFilterLabel}` : ""
      }${selectedStatus === "all"
        ? ""
        : ` · ${statusFilter.options[statusFilter.selectedIndex].text}`
      }`;
  }

  function encodeGuestName(name) {
    const bytes = new TextEncoder().encode(name);
    let binary = "";
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }

  const parentsInvitations = {
    "amaro-parents": {
      parents: "Amadeu Afonso e Amélia Makiesse Afonso",
      familyMessage:
        "o casamento do nosso querido filho, Amaro Afonso.",
      signature: "Amadeu Afonso e Amélia Makiesse Afonso🤍",
    },
    "jane-parents": {
      parents: "Filipe Hilário e Celestina Francisco",
      familyMessage: "o casamento da nossa querida filha, Jane.",
      signature: "Filipe Hilário e Celestina Francisco🤍",
    },
  };

  function buildInvitation(guest) {
    const invitationUrl = new URL("../index.html", window.location.href);
    invitationUrl.searchParams.set("g", encodeGuestName(guest.name));
    invitationUrl.searchParams.set("guests", String(guest.party));
    if (guest.table) invitationUrl.searchParams.set("mesa", guest.table);

    const isCouple = guest.party === 2;
    if (guest.confirmed) {
      const attendance = isCouple ? "da vossa presença" : "da tua presença";
      const celebrateWith = isCouple ? "convosco" : "contigo";
      const officialInvite = isCouple ? "o vosso convite oficial" : "o teu convite oficial";
      const keepInvite = isCouple ? "Guardem-no" : "Guarda-o";
      const presentInvite = isCouple ? "apresentem-no" : "apresenta-o";

      return `Que alegria! 🤍

Ficámos muito felizes com a confirmação ${attendance} — vai ser tão bom celebrar este dia ${celebrateWith}! ✨

Segue abaixo ${officialInvite}, para ${presentInvite} à entrada no dia do casamento:

🔗 ${invitationUrl.href}

${keepInvite} com carinho para terem todos os detalhes à mão.

Com muito carinho,
Amaro & Jane 💍🤍`;
    }

    const parentsInvitation = parentsInvitations[guest.messageType];
    if (parentsInvitation) {
      return `Convite de Casamento 💍🤍

Com imensa alegria e satisfação, nós, ${parentsInvitation.parents}, temos a honra de convidar V. Ex.ª a participar num dos momentos mais especiais das nossas vidas: ${parentsInvitation.familyMessage}

A cerimónia terá lugar no dia *26 de Dezembro de 2026*.

Será para nós uma enorme alegria contar com a sua presença e partilhar consigo este momento tão especial, marcado pelo amor, união e felicidade.

💌 Consulte o convite e todos os detalhes da cerimónia através do link abaixo:

🔗 ${invitationUrl.href}

Com estima e consideração,

${parentsInvitation.signature}`;
    }

    const tableLine = guest.table
      ? `\n${isCouple ? "Vocês ficam" : "Ficas"} na ${guest.table}.`
      : "";
    const possessive = isCouple ? "vosso" : "teu";
    const openInvitation = isCouple
      ? "abram-no e guardem-no"
      : "abre-o e guarda-o";
    const withGuest = isCouple ? "convosco" : "contigo";
    const personCount = isCouple ? "duas pessoas" : "uma pessoa";

    return `💌 CONVITE DE CASAMENTO 💍

Olá, ${guest.name}! 🤍

Temos uma notícia muito feliz: vamos casar! O nosso grande dia será a 26 de dezembro de 2026, em Luanda, e vai ser uma alegria enorme celebrar ${withGuest}.

Este é o ${possessive} convite personalizado — ${openInvitation} para ver todos os detalhes e ter à mão no grande dia:

${invitationUrl.href}

O convite é válido para ${personCount}.${tableLine}

Estamos a contar os dias! ✨
Com muito carinho,
Amaro & Jane 🤍`;
  }

  async function copyInvitation(guest, button) {
    const label = button.querySelector("span");
    const originalLabel = label.textContent;
    try {
      await copyText(buildInvitation(guest));
      label.textContent = "Copiado!";
      showToast(`Convite de ${guest.name} copiado.`);
    } catch (error) {
      console.error("Não foi possível copiar o convite.", error);
      showToast(
        "Não foi possível copiar. Verifique as permissões do navegador.",
        true,
      );
    } finally {
      window.setTimeout(() => {
        label.textContent = originalLabel;
      }, 1800);
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    if (!copied) {
      throw new Error("O navegador recusou a cópia para a área de transferência.");
    }
  }

  function showToast(message, isError = false) {
    toast.textContent = message;
    toast.classList.toggle("toast--error", isError);
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(
      () => toast.classList.remove("is-visible"),
      3200,
    );
  }

  searchInput.addEventListener("input", renderGuests);
  statusFilter.addEventListener("change", renderGuests);
  renderGuests();
})();
