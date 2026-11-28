document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "5519991039624";

  // Catálogo inicial (ajuste os valores conforme a tabela da cliente)
  const CATALOGO = [
    // Colchões
    {
      id: "colchao-solteiro",
      categoria: "Colchões",
      nome: "Colchão Solteiro",
      detalhe: "Com laterais",
      preco: 129,
    },
    {
      id: "colchao-casal",
      categoria: "Colchões",
      nome: "Colchão Casal",
      detalhe: "Com laterais",
      preco: 149,
    },
    {
      id: "colchao-queen",
      categoria: "Colchões",
      nome: "Colchão Queen",
      detalhe: "Com laterais",
      preco: 169,
    },
    {
      id: "colchao-king",
      categoria: "Colchões",
      nome: "Colchão King",
      detalhe: "Com laterais",
      preco: 189,
    },
    {
      id: "colchao-viuva",
      categoria: "Colchões",
      nome: "Colchão Viúva",
      detalhe: "Com laterais",
      preco: 139,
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
      preco: 49,
    },

    // Sofás (valores exemplo — ajustar com a cliente)
    {
      id: "sofa-2-lugares",
      categoria: "Sofás",
      nome: "Sofá 2 Lugares",
      detalhe: "Limpeza profunda",
      preco: 159,
    },
    {
      id: "sofa-3-lugares",
      categoria: "Sofás",
      nome: "Sofá 3 Lugares",
      detalhe: "Limpeza profunda",
      preco: 189,
    },
    {
      id: "sofa-retratil-medio",
      categoria: "Sofás",
      nome: "Sofá Retrátil / Canto Médio",
      detalhe: "Até 2,20m",
      preco: 229,
    },
    {
      id: "sofa-retratil-grande",
      categoria: "Sofás",
      nome: "Sofá Retrátil / Canto Grande",
      detalhe: "Acima de 2,20m",
      preco: 269,
    },

    // Faxina Residencial / Comercial
    {
      id: "faxina-3h",
      categoria: "Faxina",
      nome: "Faxina 3 Horas",
      detalhe: "Studio, apto pequeno ou manutenção",
      preco: 150,
    },
    {
      id: "faxina-4h",
      categoria: "Faxina",
      nome: "Faxina 4 Horas",
      detalhe: "Apto ou casa de até 2 quartos",
      preco: 195,
    },
    {
      id: "faxina-8h",
      categoria: "Faxina",
      nome: "Faxina 8 Horas (Diária)",
      detalhe: "Casa/apto maior ou faxina pesada",
      preco: 270,
    },

    // Poltronas e Cadeiras
    {
      id: "poltrona",
      categoria: "Poltronas e Cadeiras",
      nome: "Poltrona Decorativa",
      detalhe: "Unidade",
      preco: 79,
    },
    {
      id: "cadeira-jantar",
      categoria: "Poltronas e Cadeiras",
      nome: "Cadeira de Jantar",
      detalhe: "Assento e encosto",
      preco: 35,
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
      preco: 179,
    },
    {
      id: "carro-completo",
      categoria: "Automotivo",
      nome: "Higienização Interna Completa",
      detalhe: "Bancos, teto e carpete",
      preco: 249,
    },
  ];

  const state = {
    activeCategory: "Colchões",
    selected: {}, // { [id]: quantidade }
  };

  // Ano automático no rodapé
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Menu mobile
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

  // Botões de orçamento rápido nos cards de serviços
  document.querySelectorAll(".js-whatsapp-service").forEach((button) => {
    button.addEventListener("click", () => {
      const serviceName = button.dataset.service || "Higienização de Estofados";
      const message = `Olá! Vim pelo site da NanaClean e gostaria de um orçamento para *${serviceName}* em Campinas.`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });

  // Renderização e lógica do simulador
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
    itemsContainer.innerHTML = "";

    filtered.forEach((item) => {
      const qty = state.selected[item.id] || 0;
      const card = document.createElement("div");
      card.className = `item-picker-card ${qty > 0 ? "selected" : ""}`;

      card.innerHTML = `
        <div class="item-picker-info">
          <h3>${item.nome}</h3>
          <p>${item.detalhe}</p>
          <span class="item-picker-price">${formatBRL(item.preco)}</span>
        </div>
        <div class="item-picker-controls">
          ${
            qty > 0
              ? `<button type="button" class="qty-btn remove-btn" aria-label="Remover ${item.nome}">−</button>
                 <span class="qty-count">${qty}</span>`
              : ""
          }
          <button type="button" class="qty-btn add-btn" aria-label="Adicionar ${item.nome}">+</button>
        </div>
      `;

      const addBtn = card.querySelector(".add-btn");
      addBtn.addEventListener("click", () => updateQuantity(item.id, 1));

      const removeBtn = card.querySelector(".remove-btn");
      if (removeBtn) {
        removeBtn.addEventListener("click", () => updateQuantity(item.id, -1));
      }

      itemsContainer.appendChild(card);
    });
  }

  function renderSummary() {
    if (!summaryList || !summaryTotal) return;

    const entries = Object.entries(state.selected);
    if (entries.length === 0) {
      summaryList.innerHTML = `<p class="summary-empty">Nenhum item selecionado ainda. Clique em <strong>+</strong> nos itens ao lado.</p>`;
      summaryTotal.textContent = "R$ 0";
      return;
    }

    let total = 0;
    summaryList.innerHTML = "";

    entries.forEach(([id, qty]) => {
      const item = CATALOGO.find((entry) => entry.id === id);
      if (!item) return;
      const subtotal = item.preco * qty;
      total += subtotal;

      const row = document.createElement("div");
      row.className = "summary-row";
      row.innerHTML = `
        <span>${qty}x ${item.nome}</span>
        <strong>${formatBRL(subtotal)}</strong>
      `;
      summaryList.appendChild(row);
    });

    summaryTotal.textContent = formatBRL(total);
  }

  if (tabsContainer) {
    tabsContainer.addEventListener("click", (event) => {
      const btn = event.target.closest(".tab-btn");
      if (!btn) return;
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
        const defaultMsg =
          "Olá! Vim pelo site da NanaClean e gostaria de solicitar um orçamento em Campinas.";
        window.open(
          `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMsg)}`,
          "_blank",
          "noopener,noreferrer",
        );
        return;
      }

      let total = 0;
      const lines = entries.map(([id, qty]) => {
        const item = CATALOGO.find((entry) => entry.id === id);
        const subtotal = item.preco * qty;
        total += subtotal;
        return `• ${qty}x ${item.nome} (${item.detalhe}) — ${formatBRL(subtotal)}`;
      });

      const message = [
        "Olá! Vim pelo simulador do site da *NanaClean* e gostaria de agendar em *Campinas*:",
        "",
        ...lines,
        "",
        `*Total estimado:* ${formatBRL(total)}`,
      ].join("\n");

      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer",
      );
    });
  }

  renderItems();
  renderSummary();
});
