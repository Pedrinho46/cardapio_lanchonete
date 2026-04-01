let total = 0;
let servicoSelecionado = null;
let horarioSelecionado = null;

const totalElemento = document.getElementById("total");
const botoes = document.querySelectorAll(".add-btn");
const lista = document.getElementById("lista-servicos");

const modal = document.getElementById("modal");
const fechar = modal.querySelector(".fechar");
const servicoNome = document.getElementById("servico-nome");
const confirmar = document.getElementById("confirmar");

// abrir modal
botoes.forEach((botao) => {
  botao.addEventListener("click", () => {

    const card = botao.closest(".card");
    const nome = card.querySelector("h2").textContent;
    const preco = parseFloat(card.querySelector(".preco").textContent);

    servicoSelecionado = { nome, preco };

    servicoNome.textContent = nome;

    modal.style.display = "flex";
  });
});

// selecionar horário
document.querySelectorAll(".hora").forEach((h) => {
  h.addEventListener("click", () => {

    document.querySelectorAll(".hora").forEach(el => el.classList.remove("ativo"));

    h.classList.add("ativo");
    horarioSelecionado = h.textContent;
  });
});

// confirmar serviço
confirmar.addEventListener("click", () => {

  if (!servicoSelecionado) return;

  // valida horário
  if (!horarioSelecionado) {
    alert("Selecione um horário!");
    return;
  }

  const pagamento = document.getElementById("pagamento").value;

  const { nome, preco } = servicoSelecionado;

  total += preco;
  totalElemento.textContent = total.toFixed(2);

  const li = document.createElement("li");

  li.innerHTML = `
    <div>
      <strong>${nome}</strong><br>
      💰 R$ ${preco.toFixed(2)}<br>
      ⏰ ${horarioSelecionado}<br>
      💳 ${pagamento}
    </div>
    <button class="remove-btn">X</button>
  `;

  const botaoRemover = li.querySelector(".remove-btn");

  botaoRemover.addEventListener("click", () => {
    total -= preco;
    totalElemento.textContent = total.toFixed(2);
    li.remove();
  });

  lista.appendChild(li);

  // resetar tudo
  modal.style.display = "none";
  servicoSelecionado = null;
  horarioSelecionado = null;

  document.querySelectorAll(".hora").forEach(el => el.classList.remove("ativo"));
});

// fechar modal
fechar.addEventListener("click", () => {
  modal.style.display = "none";
});

// função mapa
function abrirMapa() {
  window.open("https://www.google.com/maps?q=Rua+Piauí+399+Londrina");
}