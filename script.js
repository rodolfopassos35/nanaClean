document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "5519991039624";

  // Catálogo de serviços da DaisyClean (ajuste os valores conforme a tabela da cliente)
  const CATALOGO = [
    // Colchões
    {
      id: "colchao-solteiro",
      categoria: "Colchões",
      nome: "Colchão Solteiro",
      detalhe: "Com laterais",
      preco: 150,
    },
    {
      id: "colchao-casal",
      categoria: "Colchões",
      nome: "Colchão Casal",
      detalhe: "Com laterais",
      preco: 250,
    },
    {
      id: "colchao-queen",
      categoria: "Colchões",
      nome: "Colchão Queen",
      detalhe: "Com laterais",
      preco: 300,
    },
    {
      id: "colchao-king",
      categoria: "Colchões",
      nome: "Colchão King",
      detalhe: "Com laterais",
      preco: 380,
    },
    {
      id: "colchao-viuva",
      categoria: "Colchões",
      nome: "Colchão Viúva",
      detalhe: "Com laterais",
      preco: 200,
    },
    {
      id: "colchao-bebe",
      categoria: "Colchões",
      nome: "Colchão de Bebê",
      detalhe: "Com laterais",
      preco: 89,
    },
    {
      id: "base-cama",
      categoria: "Colchões",
      nome: "Base da Cama / Box",
      detalhe: "Avulsa",
      preco: 50,
    },

    // Sofás
    {
      id: "sofa-2-lugares",
      categoria: "Sofás",
      nome: "Sofá 2 Lugares",
      detalhe: "Limpeza profunda",
      preco: 150,
    },
    {
      id: "sofa-3-lugares",
      categoria: "Sofás",
      nome: "Sofá 3 Lugares",
      detalhe: "Limpeza profunda",
      preco: 250,
    },
    {
      id: "sofa-retratil-medio",
      categoria: "Sofás",
      nome: "Sofá Retrátil / Canto Médio",
      detalhe: "Até 2,20m",
      preco: 280,
    },
    {
      id: "sofa-retratil-grande",
      categoria: "Sofás",
      nome: "Sofá Retrátil / Canto Grande",
      detalhe: "Acima de 2,20m",
      preco: 320,
    },

    // Poltronas e Cadeiras
    {
      id: "poltrona",
      categoria: "Poltronas e Cadeiras",
      nome: "Poltrona Pequena",
      detalhe: "Unidade",
      preco: 70,
    },
    {
      id: "poltrona-grande",
      categoria: "Poltronas e Cadeiras",
      nome: "Poltrona Grande",
      detalhe: "Unidade",
      preco: 100,
    },
    {
      id: "cadeira-jantar",
      categoria: "Poltronas e Cadeiras",
      nome: "Cadeira de Jantar",
      detalhe: "Assento e encosto",
      preco: 50,
    },
    {
      id: "cadeira-escritorio",
      categoria: "Poltronas e Cadeiras",
      nome: "Cadeira de Escritório",
      detalhe: "Assento e encosto",
      preco: 50,
    },
    {
      id: "puff",
      categoria: "Poltronas e Cadeiras",
      nome: "Puff / Banqueta",
      detalhe: "Unidade",
      preco: 45,
    },

    // Automotivo
    {
      id: "carro-bancos",
      categoria: "Automotivo",
      nome: "Bancos Automotivos",
      detalhe: "Jogo completo",
      preco: 200,
    },
    {
      id: "carro-completo",
      categoria: "Automotivo",
      nome: "Higienização Interna Completa",
      detalhe: "Bancos, teto e carpete",
      preco: 250,
    },

    // Tapetes e Carpetes
    {
      id: "tapete-pequeno",
      categoria: "Tapetes e Carpetes",
      nome: "Tapete Pequeno",
      detalhe: "Até 1,5m²",
      preco: 150,
    },
    {
      id: "tapete-medio",
      categoria: "Tapetes e Carpetes",
      nome: "Tapete Médio",
      detalhe: "De 1,5m² a 3m²",
      preco: 200,
    },
    {
      id: "tapete-grande",
      categoria: "Tapetes e Carpetes",
      nome: "Tapete Grande",
      detalhe: "Acima de 3m²",
      preco: 250,
    },

    // Cortinas e Persianas
    {
      id: "cortina-pequena",
      categoria: "Cortinas e Persianas",
      nome: "Cortina / Persiana Pequena",
      detalhe: "Até 1,5m²",
      preco: 100,
    },
    {
      id: "cortina-medio",
      categoria: "Cortinas e Persianas",
      nome: "Cortina / Persiana Média",
      detalhe: "De 1,5m² a 3m²",
      preco: 170,
    },
    {
      id: "cortina-grande",
      categoria: "Cortinas e Persianas",
      nome: "Cortina / Persiana Grande",
      detalhe: "Acima de 3m²",
      preco: 250,
    },
  ];

  const state = {
    activeCategory: "Colchões",
    selected: {},
  };

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function openWhatsapp(message) {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  document.querySelectorAll(".js-whatsapp-service").forEach((button) => {
    button.addEventListener("click", () => {
      const serviceName = button.dataset.service || "Higienização de Estofados";
      openWhatsapp(
        `Olá! Vim pelo site da DaisyClean e gostaria de um orçamento para *${serviceName}* em Campinas.`,
      );
    });
  });

  const tabsContainer = document.getElementById("simulatorTabs");
  const itemsContainer = document.getElementById("simulatorItems");
  const summaryList = document.getElementById("summaryList");
  const summaryTotal = document.getElementById("summaryTotal");
  const sendQuoteBtn = document.getElementById("sendQuoteWhatsapp");

  const formatBRL = (value) =>
    value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    });

  function updateQuantity(itemId, delta) {
    const current = state.selected[itemId] || 0;
    const next = Math.max(0, current + delta);
    if (next === 0) {
      delete state.selected[itemId];
    } else {
      state.selected[itemId] = next;
    }
    renderItems();
    renderSummary();
  }

  function renderItems() {
    if (!itemsContainer) return;

    const filtered = CATALOGO.filter(
      (item) => item.categoria === state.activeCategory,
    );
    itemsContainer.replaceChildren();

    filtered.forEach((item) => {
      const qty = state.selected[item.id] || 0;
      const card = document.createElement("div");
      card.className = `item-picker-card ${qty > 0 ? "selected" : ""}`;

      const info = document.createElement("div");
      info.className = "item-picker-info";

      const title = document.createElement("h3");
      title.textContent = item.nome;

      const detail = document.createElement("p");
      detail.textContent = item.detalhe;

      const price = document.createElement("span");
      price.className = "item-picker-price";
      price.textContent = formatBRL(item.preco);

      info.append(title, detail, price);

      const controls = document.createElement("div");
      controls.className = "item-picker-controls";

      if (qty > 0) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "qty-btn remove-btn";
        removeBtn.setAttribute("aria-label", `Remover ${item.nome}`);
        removeBtn.textContent = "−";
        removeBtn.addEventListener("click", () => updateQuantity(item.id, -1));

        const count = document.createElement("span");
        count.className = "qty-count";
        count.textContent = String(qty);

        controls.append(removeBtn, count);
      }

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "qty-btn add-btn";
      addBtn.setAttribute("aria-label", `Adicionar ${item.nome}`);
      addBtn.textContent = "+";
      addBtn.addEventListener("click", () => updateQuantity(item.id, 1));

      controls.appendChild(addBtn);
      card.append(info, controls);
      itemsContainer.appendChild(card);
    });
  }

  function renderSummary() {
    if (!summaryList || !summaryTotal) return;

    const entries = Object.entries(state.selected);
    summaryList.replaceChildren();

    if (entries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "summary-empty";
      empty.append("Nenhum item selecionado ainda. Clique em ");
      const strong = document.createElement("strong");
      strong.textContent = "+";
      empty.append(strong, " nos itens ao lado.");
      summaryList.appendChild(empty);
      summaryTotal.textContent = "R$ 0";
      return;
    }

    let total = 0;

    entries.forEach(([id, qty]) => {
      const item = CATALOGO.find((entry) => entry.id === id);
      if (!item) return;

      const subtotal = item.preco * qty;
      total += subtotal;

      const row = document.createElement("div");
      row.className = "summary-row";

      const label = document.createElement("span");
      label.textContent = `${qty}x ${item.nome}`;

      const value = document.createElement("strong");
      value.textContent = formatBRL(subtotal);

      row.append(label, value);
      summaryList.appendChild(row);
    });

    summaryTotal.textContent = formatBRL(total);
  }

  if (tabsContainer) {
    tabsContainer.addEventListener("click", (event) => {
      const btn = event.target.closest(".tab-btn");
      if (!btn || !btn.dataset.category) return;

      state.activeCategory = btn.dataset.category;
      tabsContainer
        .querySelectorAll(".tab-btn")
        .forEach((tab) => tab.classList.remove("active"));
      btn.classList.add("active");
      renderItems();
    });
  }

  if (sendQuoteBtn) {
    sendQuoteBtn.addEventListener("click", () => {
      const entries = Object.entries(state.selected);
      if (entries.length === 0) {
        openWhatsapp(
          "Olá! Vim pelo site da DaisyClean e gostaria de solicitar um orçamento em Campinas.",
        );
        return;
      }

      let total = 0;
      const lines = entries
        .map(([id, qty]) => {
          const item = CATALOGO.find((entry) => entry.id === id);
          if (!item) return null;
          const subtotal = item.preco * qty;
          total += subtotal;
          return `• ${qty}x ${item.nome} (${item.detalhe}) — ${formatBRL(subtotal)}`;
        })
        .filter(Boolean);

      const message = [
        "Olá! Vim pelo simulador do site da *DaisyClean* e gostaria de agendar em *Campinas*:",
        "",
        ...lines,
        "",
        `*Total estimado:* ${formatBRL(total)}`,
      ].join("\n");

      openWhatsapp(message);
    });
  }

  renderItems();
  renderSummary();
});
