// SELECIONA TODOS OS BOTÕES "ADICIONAR"
// const botoesAdicionar = document.querySelectorAll(".produto button");

// SELECIONA A LISTA ONDE VÃO OS PEDIDOS
const listaPedido = document.getElementById("lista-pedido");

// SELECIONA O TOTAL
const totalElemento = document.getElementById("total");

// VARIÁVEL QUE GUARDA O VALOR TOTAL
let total = 0;

// PERCORRE TODOS OS BOTÕES
// botoesAdicionar.forEach(botao => {

//     // ADICIONA EVENTO DE CLIQUE
//     botao.addEventListener("click", () => {

//         // PEGA O CARD DO PRODUTO (DIV PAI)
//         const produto = botao.parentElement;

//         // PEGA O NOME DO PRODUTO
//         const nome = produto.querySelector("h3").innerText;

//         // PEGA O PREÇO DO PRODUTO
//         const precoTexto = produto.querySelector(".preco").innerText;

//         // REMOVE "R$" E TROCA "," POR "." PRA VIRAR NÚMERO
//         const preco = parseFloat(
//             precoTexto.replace("R$", "").replace(",", ".")
//         );

//         // CRIA UM ITEM NA LISTA
//         const item = document.createElement("li");

//         // DEFINE O TEXTO DO ITEM
//         item.innerText = `${nome} - ${precoTexto}`;

//         // ADICIONA O ITEM NA LISTA
//         listaPedido.appendChild(item);

//         // SOMA NO TOTAL
//         total += preco;

//         // ATUALIZA O TEXTO DO TOTAL
//         totalElemento.innerText = `Total: R$ ${total.toFixed(2)}`;

//     });


    const botaoExcluir = document.getElementById("excluir-pedido");
    botaoExcluir.addEventListener("click", () => {
        // LIMPA A LISTA DE PEDIDOS
        listaPedido.innerHTML = "";
        // ZERA O TOTAL
        total = 0;
        // ATUALIZA O TEXTO DO TOTAL
        totalElemento.innerText = `Total: R$ ${total.toFixed(2)}`;
    });
    

    // ELEMENTOS DA MODAL
const modal = document.getElementById("modal");
const modalNome = document.getElementById("modal-nome");
const inputQtd = document.getElementById("quantidade");
const inputObs = document.getElementById("observacao");

const btnConfirmar = document.getElementById("confirmar");
const btnFechar = document.getElementById("fechar");

// VARIÁVEL TEMP PRA GUARDAR PRODUTO
let produtoAtual = null;

// PEGA TODOS OS BOTÕES ADICIONAR
const botoes = document.querySelectorAll(".produto button");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {

        // PEGA O PRODUTO
        produtoAtual = botao.parentElement;

        // PEGA O NOME
        const nome = produtoAtual.querySelector("h3").innerText;

        // COLOCA NO TÍTULO DA MODAL
        modalNome.innerText = nome;

        // RESET CAMPOS
        inputQtd.value = 1;
        inputObs.value = "";

        // ABRE MODAL
        modal.style.display = "flex";
    });
});

// FECHAR MODAL
btnFechar.addEventListener("click", () => {
    modal.style.display = "none";
});

// CONFIRMAR
btnConfirmar.addEventListener("click", () => {

    const nome = produtoAtual.querySelector("h3").innerText;
    const precoTexto = produtoAtual.querySelector(".preco").innerText;

    const preco = parseFloat(
        precoTexto.replace("R$", "").replace(",", ".")
    );

    const quantidade = parseInt(inputQtd.value);
    const observacao = inputObs.value;

    // CRIA ITEM
    const item = document.createElement("li");

    item.innerText = `${nome} x${quantidade} - ${precoTexto}`;

    if (observacao) {
        item.innerText += ` | Obs: ${observacao}`;
    }

    listaPedido.appendChild(item);

    // ATUALIZA TOTAL
    total += preco * quantidade;
    totalElemento.innerText = `Total: R$ ${total.toFixed(2)}`;

    // FECHA MODAL
    modal.style.display = "none";
});

