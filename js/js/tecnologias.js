const tecnologias = [
  {
    nome: "React",
    categoria: "frontend",
    nivel: "intermediário",
    paraQueServe: "Criar interfaces de usuário dinâmicas.",
    pros: ["Componentização", "Grande comunidade"],
    contras: ["Curva de aprendizado", "JSX pode confundir"],
    quandoEvitar: "Projetos simples ou estáticos.",
    link: "https://reactjs.org",
    quandoEscolher: ["Componentes reutilizáveis", "SPA", "Grande ecossistema"]
  },
  {
    nome: "Node.js",
    categoria: "backend",
    nivel: "intermediário",
    paraQueServe: "Execução de JavaScript no servidor.",
    pros: ["Alta performance", "Mesmo idioma no back/front"],
    contras: ["Callbacks", "Menos robusto que linguagens maduras"],
    quandoEvitar: "Aplicações CPU-intensivas.",
    link: "https://nodejs.org",
    quandoEscolher: ["API REST rápida", "Realtime apps", "Mesmo time no back/front"]
  },
  // Adicione mais 8+ tecnologias aqui seguindo o mesmo padrão...
];

const grid = document.getElementById("grid");
const busca = document.getElementById("busca");
const botoesFiltro = document.querySelectorAll(".filtro");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalResumo = document.getElementById("modal-resumo");
const modalLista = document.getElementById("modal-quando-escolher");
const modalLink = document.getElementById("modal-link");
const fecharModal = document.getElementById("fechar-modal");

let filtroAtual = localStorage.getItem("filtroCategoria") || "todos";

function renderCards() {
  grid.innerHTML = "";

  const termoBusca = busca.value.toLowerCase();
  const filtradas = tecnologias.filter(tec => {
    const correspondeCategoria = filtroAtual === "todos" || tec.categoria === filtroAtual;
    const correspondeBusca = tec.nome.toLowerCase().includes(termoBusca);
    return correspondeCategoria && correspondeBusca;
  });

  filtradas.forEach(tec => {
    const card = document.createElement("article");
    card.className = "tecnologia-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.innerHTML = `
      <h3>${tec.nome}</h3>
      <p>${tec.paraQueServe}</p>
      <p><strong>Prós:</strong> ${tec.pros.join(", ")}</p>
      <p><strong>Contras:</strong> ${tec.contras.join(", ")}</p>
      <span class="badge">${tec.nivel}</span>
    `;
    card.addEventListener("click", () => abrirModal(tec));
    grid.appendChild(card);
  });
}

function aplicarFiltro(categoria) {
  filtroAtual = categoria;
  localStorage.setItem("filtroCategoria", categoria);

  botoesFiltro.forEach(btn => {
    const ativo = btn.dataset.categoria === categoria;
    btn.setAttribute("aria-pressed", ativo);
  });

  renderCards();
}

function abrirModal(tec
