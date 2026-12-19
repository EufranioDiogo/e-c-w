(() => {
  "use strict";

  const guests = [
    { name: "Abel Chivukuvuku", party: 1 },
    { name: "aderito antonio joão e Esposa", party: 2 },
    { name: "Adolfo senga e Esposa", party: 2 },
    { name: "Adolfo senga e esposa", party: 2 },
    { name: "Adriano Bernado", party: 1 },
    { name: "Adriano Sampaio e Milú Sampaio", party: 2 },
    { name: "Afonso Paulo e Esposa", party: 2 },
    { name: "Alberico Valentim", party: 1 },
    { name: "Alberto Costa e Esposa", party: 2 },
    { name: "Alberto Paulo", party: 2 },
    { name: "Alberto Tomene paulo e Esposa", party: 2 },
    { name: "Alegriano Baptista Paulo", party: 1 },
    { name: "Alexandra e Esposo", party: 2 },
    { name: "Alexandre Cristóvão e Esposa", party: 2 },
    { name: "Alves Domingos", party: 1 },
    { name: "Amadeu Afonso e Esposa", party: 2 },
    { name: "Amadeu Gabriel e Esposa", party: 2 },
    { name: "Amancio e Esposa", party: 2 },
    { name: "Amélia e Esposo", party: 2 },
    { name: "Amaro e Jane", party: 2 },
    { name: "Amiel da Rosa", party: 1 },
    { name: "Amilcar e Esposa", party: 2 },
    { name: "Ana Lectícia e noivo", party: 2 },
    { name: "Ana Lohoca Martins", party: 1 },
    { name: "Ana Luísa Prazer e esposo", party: 2 },
    { name: "Anastácio e Esposa", party: 2 },
    { name: "Anastácio P. nelito E JoeLma G. Caiaca", party: 2 },
    { name: "Anibal Pululo e Esposa", party: 2 },
    { name: "Aniceto Luvunga José", party: 1 },
    { name: "Antonio da Luz e Esposa", party: 2 },
    { name: "António Kabanda", party: 1 },
    { name: "António Tomás", party: 1 },
    { name: "Apolinário Canhala", party: 1 },
    { name: "Armindo Kassessa Satonole", party: 2 },
    { name: "Artur Vasco e esposa", party: 2 },
    { name: "Augusto Araújo", party: 0 },
    { name: "Augusto e Esposa", party: 2 },
    { name: "Benedita e Acompanhante", party: 2 },
    { name: "Brayner DOmingos & Elisabeth Mukuendji", party: 2 },
    { name: "Carlos Cruz e Esposa", party: 2 },
    { name: "Carlos Elizandro Correia Esteves", party: 1 },
    { name: "Carlos Elizandro e Esposa", party: 2 },
    { name: "Carlos Lima", party: 1 },
    { name: "Carlos Palhares e Acompanhante", party: 2 },
    { name: "Carlota Costa e Esposo", party: 2 },
    { name: "Casal Amadeu Afonso", party: 2 },
    { name: "Casal Ebo", party: 2 },
    { name: "Cássia Lopes", party: 1 },
    { name: "Catarina Costa e Esposo", party: 2 },
    { name: "Cecilia Araújo", party: 1 },
    { name: "Celio Neto", party: 1 },
    { name: "Channelta e Elsio", party: 2 },
    { name: "Cidiana  Alice e noivo", party: 2 },
    { name: "Claudia Patrícia e Acompanhante", party: 2 },
    { name: "Cleidiane Almeida", party: 1 },
    { name: "Clelia  Pedro e esposo", party: 2 },
    { name: "Cucuca e Esposo", party: 2 },
    { name: "Dacosta Junior e Esposa", party: 2 },
    { name: "Darlene David", party: 1 },
    { name: "Dedaldino José e Esposa", party: 2 },
    { name: "Dedé e Esposa", party: 2 },
    { name: "Dei e Esposa", party: 2 },
    { name: "Delcio Almeida", party: 1 },
    { name: "Dello Correia", party: 1 },
    { name: "Domilde Almeida e Esposa", party: 2 },
    { name: "Domingos Antônio e esposa", party: 2 },
    { name: "Domingos Roque da Silva e Esposa", party: 2 },
    { name: "Dorivaldo Piedade", party: 1 },
    { name: "Edith José", party: 1 },
    { name: "Edson muhongo", party: 1 },
    { name: "Edson Senga", party: 1 },
    { name: "Eliel Sampaio e Akyra Gamboa", party: 2 },
    { name: "Elisabeth Fernando", party: 1 },
    { name: "Elisandra Senga", party: 2 },
    { name: "Elisandra senga", party: 1 },
    { name: "Elton Garcia", party: 1 },
    { name: "Emerande dos Santos e Esposa", party: 2 },
    { name: "Emília e Alessandro", party: 2 },
    { name: "Emiliano Brito", party: 1 },
    { name: "Erickson e Esposa", party: 2 },
    { name: "Ericson ubeca José António", party: 1 },
    { name: "Ermelinda Paulo Nelito Cassange e esposo", party: 2 },
    { name: "Esmael Esteves Pululo Capitão", party: 1 },
    { name: "Esperança Afonso", party: 1 },
    { name: "Esperança Paulo", party: 1 },
    { name: "Esperança Paulo", party: 1 },
    { name: "Esperança Senga", party: 1 },
    { name: "Estacio Pombal", party: 2 },
    { name: "Eufránio e creuma", party: 2 },
    { name: "Evandro José e Acompanhante", party: 2 },
    { name: "Fatima senga", party: 1 },
    { name: "Fernando e esposa", party: 0 },
    { name: "Fernando Maria e Esposa", party: 2 },
    { name: "Franciliana Almeida e Esposo", party: 2 },
    { name: "Francisco Brito e Esposa", party: 2 },
    { name: "Francisco Manuel e esposa", party: 2 },
    { name: "Francisco Mateta e Esposa", party: 2 },
    { name: "Frederico João e Esposa", party: 2 },
    { name: "Genoveva de Brito", party: 2 },
    { name: "Gonçalves José e Esposa", party: 2 },
    { name: "Graciana Paulo", party: 1 },
    { name: "Graciete julio,tukayana pedro", party: 2 },
    { name: "Helder Brito e esposa", party: 2 },
    { name: "Helder e Esposa", party: 2 },
    { name: "Hélder Matondo e esposa", party: 2 },
    { name: "Helder Mutu e esposa", party: 2 },
    { name: "Helena Cazequele", party: 2 },
    { name: "Herculano e Esposa", party: 2 },
    { name: "Herculano e Izaida", party: 2 },
    { name: "Hernani Sanuca e esposa", party: 2 },
    { name: "Heytor Inácio e noiva", party: 2 },
    { name: "Honoria Pululo", party: 1 },
    { name: "HONORIA PULULO E LOURENÇO KULA", party: 2 },
    { name: "Hortêncio Francisco e Esposa", party: 2 },
    { name: "Ilídio e Esposa", party: 2 },
    { name: "Imaculada Faustino", party: 0 },
    { name: "Inácio calulu e esposa", party: 2 },
    { name: "Inocêncio Lunga", party: 1 },
    { name: "Isabel Elias e Esposo", party: 2 },
    { name: "Isabel mota liz e Acompanhante", party: 2 },
    { name: "Isabel Ntima", party: 1 },
    { name: "Isabelntima ntima", party: 1 },
    { name: "Jamilsom e Esposa", party: 2 },
    { name: "Janira Zua", party: 1 },
    { name: "Jimy Porfirio e Esposa", party: 2 },
    { name: "João Metódio e esposa", party: 2 },
    { name: "João Ricardo e Marlene Ricardo", party: 2 },
    { name: "Joel canhala", party: 1 },
    { name: "Joelson e Paula", party: 2 },
    { name: "José Boio e Esposa", party: 2 },
    { name: "José Gaspar e Esposa", party: 2 },
    { name: "José Gaspar Francisco", party: 2 },
    { name: "Jose Zumbuca e Esposa", party: 2 },
    { name: "Josiane Priscila", party: 1 },
    { name: "Josimar Lucamba", party: 1 },
    { name: "Júlio Jorge", party: 1 },
    { name: "Judith Miriam e Acompanhante", party: 2 },
    { name: "Kátia calombe", party: 1 },
    { name: "Kevin e Esposa", party: 2 },
    { name: "Kissima Keita", party: 1 },
    { name: "Lai", party: 1 },
    { name: "Lia Silva", party: 1 },
    { name: "Lídia Salamanca", party: 1 },
    { name: "Lourenço Kula e Honória Pululo", party: 2 },
    { name: "Lucinda Muhongo", party: 2 },
    { name: "Luna Brandão", party: 1 },
    { name: "Mafuta Alberto", party: 1 },
    { name: "Maludi josé", party: 1 },
    { name: "Maninho e Esposa", party: 2 },
    { name: "Márcia Lizeth", party: 1 },
    { name: "Márcia Luís", party: 2 },
    { name: "Marcia Luís e noivo", party: 2 },
    { name: "Márcia Soma e Acompanhante", party: 2 },
    { name: "Maria Dongo e esposo", party: 2 },
    { name: "Maria e Marcelo Pimentel", party: 2 },
    { name: "Maria Joaquina", party: 1 },
    { name: "Maria Lucas", party: 1 },
    { name: "Maria Rosa Fernandes", party: 0 },
    { name: "Marina Santiago e Acompanhante", party: 2 },
    { name: "Mario e Esposa", party: 2 },
    { name: "Mariquinha e Mário", party: 2 },
    { name: "Marisa dos Santos", party: 1 },
    { name: "Mateus Campos", party: 1 },
    { name: "Maurício da Costa e esposa", party: 2 },
    { name: "Mauro Coelho e Esposa", party: 2 },
    { name: "Mirian Manuel e Esposo", party: 2 },
    { name: "Mirian Mateus e acompanhante", party: 2 },
    { name: "Mongo Saraiva e Esposa", party: 2 },
    { name: "Myssot Limília Ginga e Esposo", party: 2 },
    { name: "Nadine Coelho", party: 2 },
    { name: "Natalício da Silva e Esposa", party: 2 },
    { name: "Nelito Victor e Esposa", party: 2 },
    { name: "Nelo e Shirley", party: 2 },
    { name: "Neto Martins", party: 1 },
    { name: "Nickson e esposa", party: 2 },
    { name: "Nickson Pinto e Esposa", party: 2 },
    { name: "Nila e Acompanhante", party: 2 },
    { name: "Aninhas e Acompanhante", party: 2 },
    { name: "Noémia Mazele e Yara mazele", party: 2 },
    { name: "Nuno Pina", party: 1 },
    { name: "Odserene Patrícia Saraiva Diomar", party: 0 },
    { name: "Olívia Yohanna e Lukenia", party: 2 },
    { name: "Orlando e Esposa", party: 2 },
    { name: "Osvaldo de Jesus e Catarina Costa", party: 2 },
    { name: "Paiva Armando Lutumba e sua Esposa", party: 2 },
    { name: "Passos e Esposa", party: 2 },
    { name: "Patricia", party: 1 },
    { name: "Patricia diomar", party: 1 },
    { name: "Rita Lima", party: 0 },
    { name: "Ritinha e Esposo", party: 2 },
    { name: "Rosa vela Fernandes e Esposo", party: 2 },
    { name: "Rosaly e Esposo", party: 2 },
    { name: "Sahyra Furtado", party: 1 },
    { name: "Samira Boavida e Esposo", party: 2 },
    { name: "Sávio Miguel", party: 1 },
    { name: "Schelsia Menga", party: 1 },
    { name: "Shelsea Costa", party: 1 },
    { name: "Simão e Eva", party: 2 },
    { name: "Suzeth Madalena Quimbamba Dala", party: 1 },
    { name: "Taffarel Tavares", party: 1 },
    { name: "Tatiana Brito e Acompanhante", party: 2 },
    { name: "Tia Zinha e Esposo", party: 2 },
    { name: "Tio Gino e Acompanhante", party: 2 },
    { name: "Valdemar Sebastião Gonçalves - Keury", party: 1 },
    { name: "Valdimiro Gabriel e esposa", party: 2 },
    { name: "Vanélia Rodrigues", party: 1 },
    { name: "Vânia Alberto", party: 1 },
    { name: "Vanilda T. Dos Santos Van-Dúnem", party: 1 },
    { name: "Vanusa Miranda e Esposo", party: 2 },
    { name: "Victoriano e Esposa", party: 2 },
    { name: "Virgínia Chivukuvuku", party: 1 },
    { name: "Walter José António Gomes", party: 2 },
    { name: "Wilker e Alex", party: 2 },
    { name: "Zacarias Brito e Esposa", party: 2 },
    { name: "Zacarias Chipuia", party: 1 },
    { name: "Júlio e Esposa", party: 2 },
    { name: "Zenea Cipriano e Esposo", party: 2 },
    { name: "Zulmira Brito e Esposo", party: 2 },
    { name: "Paulo Jacinto e Esposa", party: 2 },
    { name: "Padre Malamba", party: 1 },
    { name: "Cristovão Bala", party: 1 },
    { name: "Guilhermina da Luz", party: 1 },
        { name: "Elisa de Carvalho", party: 1 }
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
  personCount.textContent = String(guests.reduce((total, guest) => total + guest.party, 0));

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
    party.textContent = `${guest.party} ${guest.party === 1 ? "convidado" : "convidados"} · confirmação ${String(index + 1).padStart(2, "0")}`;

    const button = document.createElement("button");
    button.className = "copy-button";
    button.type = "button";
    button.setAttribute("aria-label", `Copiar convite para ${guest.name}`);
    button.innerHTML = '<svg class="copy-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1.5"></rect><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"></path></svg><span>Copiar convite</span>';
    button.addEventListener("click", () => copyInvitation(guest, button));

    details.append(name, party);
    card.append(details, button);
    return card;
  }

  function renderGuests() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase("pt");
    const matches = guests
      .map((guest, index) => ({ guest, index }))
      .filter(({ guest }) => guest.name.toLocaleLowerCase("pt").includes(searchTerm));

    guestGrid.replaceChildren(...matches.map(({ guest, index }) => makeCard(guest, index)));
    emptyState.hidden = matches.length > 0;
    listStatus.textContent = searchTerm
      ? `${matches.length} ${matches.length === 1 ? "resultado" : "resultados"}`
      : `${guests.length} confirmações recebidas`;
  }

  function buildInvitation(guest) {
    const invitationUrl = new URL("./convite.html", window.location.href);
    invitationUrl.searchParams.set("guest", guest.name);
    invitationUrl.searchParams.set("guests", String(guest.party));

    return `🤍 CONVITE OFICIAL DE CASAMENTO 💍

${guest.name}

Este convite é pessoal e intransmissível e contém os nomes dos convidados previamente confirmados, destinando-se à sua identificação e controlo de acesso à entrada do evento.

Convite: ${invitationUrl.href}

Pedimos, por gentileza, que guardem o convite e o tenham consigo no dia do casamento, uma vez que a sua apresentação será obrigatória para o acesso ao evento.

Com carinho,
Aníbal & Tílcia 🤍`;
  }

  async function copyInvitation(guest, button) {
    const originalLabel = button.querySelector("span").textContent;
    try {
      await copyText(buildInvitation(guest));
      button.querySelector("span").textContent = "Copiado!";
      showToast(`Convite de ${guest.name} copiado.`);
    } catch (error) {
      console.error("Não foi possível copiar o convite.", error);
      showToast("Não foi possível copiar. Verifique as permissões do navegador.", true);
    } finally {
      window.setTimeout(() => {
        const label = button.querySelector("span");
        if (label) label.textContent = originalLabel;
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
    if (!copied) throw new Error("O navegador recusou a cópia para a área de transferência.");
  }

  function showToast(message, isError = false) {
    toast.textContent = message;
    toast.classList.toggle("toast--error", isError);
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  searchInput.addEventListener("input", renderGuests);
  renderGuests();
})();
