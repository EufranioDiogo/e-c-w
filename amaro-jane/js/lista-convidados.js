(() => {
  "use strict";

  // Add a table property (for example, "Mesa 1") when seating is assigned.
  const guests = [
    { name: "Silva Paulo e Esposa", party: 2 },
    { name: "Leão Afonso e Esposa", party: 2 },
    { name: "Afonso Paca e Esposa", party: 2 },
    { name: "Paiva Lutumba e Esposa", party: 2 },
    { name: "Marta David", party: 1 },
    { name: "Paulo e Esposa", party: 2 },
    { name: "Anastácio e Esposa", party: 2 },
    { name: "Engracia e Mafuta", party: 2 },
    { name: "Alegriano Lelé", party: 1 },
    { name: "Fernando Túbila e Esposa", party: 2 },
    { name: "Carlito Kinanga e Esposa", party: 2 },
    { name: "António Kololo e Esposa", party: 2 },
    { name: "Castro Kembila e Esposa", party: 2 },
    { name: "José Samuel e Esposa", party: 2 },
    { name: "Jeremias Bernardo", party: 1 },
    { name: "André Sanda e Esposa", party: 2 },
    { name: "David Quissamba e Esposa", party: 2 },
    { name: "Pedro Francisco e Esposa", party: 2 },
    { name: "Paulo Adriano e Esposa", party: 2 },
    { name: "Mário Bento e Esposa", party: 2 },
    { name: "Tomás Lutchamissa", party: 1 },
    { name: "Manuel Tomás", party: 1 },
    { name: "Marcolino Mabanda", party: 1 },
    { name: "Malaquias e esposa", party: 2 },
    { name: "Ângela e Maria de Fátima", party: 2 },
    { name: "Carlito e esposa", party: 2 },
    { name: "Quito e esposa", party: 2 },
    { name: "Wilson e esposa", party: 2 },
    { name: "Jojô e esposa", party: 2 },
    { name: "Marussa e Aida", party: 2 },
    { name: "Márcio e esposa", party: 2 },
    { name: "Lucia e Barona", party: 2 },
    { name: "Agostinho e esposa", party: 2 },
    { name: "Osvaldo e esposa", party: 2 },
    { name: "Gilssandro e esposa", party: 2 },
    { name: "Yara e Dina", party: 2 },
    { name: "Maninha", party: 1 },
    { name: "Analtina", party: 1 },
    { name: "Juelma", party: 1 },
    { name: "Alberto e esposa", party: 2 },
    { name: "Mira e esposa", party: 2 },
    { name: "Jane e esposo", party: 2 },
    { name: "Rafael e esposa", party: 2 },
    { name: "Emília e acompanhante", party: 2 },
    { name: "Liliane e esposo", party: 2 },
    { name: "Aida e esposo", party: 2 },
    { name: "Alcides e esposa", party: 2 },
    { name: "Tamara e esposo", party: 2 },
    { name: "Sany e acompanhante", party: 2 },
    { name: "Vinicius e Cátia", party: 2 },
    { name: "Téte e São", party: 2 },
    { name: "Bebucha e Ceu", party: 2 },
    { name: "Amélia e Santa", party: 2 },
    { name: "Fatô e Gia", party: 2 },
    { name: "Márcio", party: 1 },
    { name: "Hermifânia", party: 1 },
    { name: "Tílcia e Esposo", party: 2 },
    { name: "Dawton", party: 1 },
    { name: "Marcelina (Fofa)", party: 1 },
    { name: "Tumba Germana", party: 1 },
    { name: "Wilson da Silva e noiva", party: 2 },
    { name: "Edith José", party: 1 },
    { name: "Arnaldo e Esposa", party: 2 },
    { name: "Felizardo e Esposa", party: 2 },
    { name: "Tiago", party: 1 },
    { name: "Hilário e noiva", party: 2 },
    { name: "Lundioco e Esposa", party: 2 },
    { name: "Florência", party: 1 },
    { name: "Jakson e Yola", party: 2 },
    { name: "Júlio Jorge", party: 1 },
    { name: "Bia", party: 1 },
  ];

  const guestGrid = document.getElementById("guest-grid");
  const searchInput = document.getElementById("guest-search");
  const recordCount = document.getElementById("guest-record-count");
  const personCount = document.getElementById("guest-person-count");
  const listStatus = document.getElementById("list-status");
  const emptyState = document.getElementById("empty-state");
  const toast = document.getElementById("copy-toast");
  let toastTimeout;

  recordCount.textContent = String(guests.length);
  personCount.textContent = String(
    guests.reduce((total, guest) => total + guest.party, 0),
  );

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
    party.textContent = `${guest.party} ${guest.party === 1 ? "pessoa" : "pessoas"} · convite ${String(index + 1).padStart(2, "0")}${
      guest.table ? ` · Mesa ${guest.table}` : ""
    }`;

    const button = document.createElement("button");
    button.className = "copy-button";
    button.type = "button";
    button.setAttribute("aria-label", `Copiar convite para ${guest.name}`);
    button.innerHTML =
      '<svg class="copy-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1.5"></rect><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"></path></svg><span>Copiar convite</span>';
    button.addEventListener("click", () => copyInvitation(guest, button));

    details.append(name, party);
    card.append(details, button);
    return card;
  }

  function renderGuests() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase("pt");
    const matches = guests
      .map((guest, index) => ({ guest, index }))
      .filter(({ guest }) =>
        guest.name.toLocaleLowerCase("pt").includes(searchTerm),
      );

    guestGrid.replaceChildren(
      ...matches.map(({ guest, index }) => makeCard(guest, index)),
    );
    emptyState.hidden = matches.length > 0;
    listStatus.textContent = searchTerm
      ? `${matches.length} ${matches.length === 1 ? "resultado" : "resultados"}`
      : `${guests.length} convites preparados`;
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

  function buildInvitation(guest) {
    const invitationUrl = new URL("../index.html", window.location.href);
    invitationUrl.searchParams.set("g", encodeGuestName(guest.name));
    invitationUrl.searchParams.set("guests", String(guest.party));
    if (guest.table) invitationUrl.searchParams.set("mesa", guest.table);

    const isCouple = guest.party === 2;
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
  renderGuests();
})();
