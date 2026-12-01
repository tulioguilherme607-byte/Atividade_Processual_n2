const carrinho = [
  { nome: "Caderno",     preco: 18.5, qtd: 3 },
  { nome: "Caneta",      preco: 4,    qtd: 10 },
  { nome: "Mochila",     preco: 150,  qtd: 1 },
  { nome: "Calculadora", preco: 80,   qtd: 0 },
  { nome: "Fone",        preco: 95,   qtd: 2 }
];

// ---- PARTE DO ALUNO: complete as três funções (arrow functions) ----

// 1) map: devolva um array com o subtotal (preco * qtd) de cada item
const subtotais = itens => itens.map(i => i.preco * i.qtd);

// 2) filter: devolva só os itens com qtd maior que zero
const itensLevados = itens => itens.filter(i => i.qtd > 0);

// 3) reduce: devolva o total a pagar (soma de preco * qtd)
const totalCarrinho = itens => 0;

// ---- PARTE PRONTA: não altere daqui para baixo ----
const mostrar = (id, linhas) => {
  document.getElementById(id).innerHTML =
    linhas.map(l => "<li>" + l + "</li>").join("");
};

mostrar("subtotais", subtotais(carrinho).map((v, i) => carrinho[i].nome + ": R$ " + v.toFixed(2)));
mostrar("levados", itensLevados(carrinho).map(i => i.nome + " (" + i.qtd + ")"));
document.getElementById("total").textContent = "R$ " + totalCarrinho(carrinho).toFixed(2);

console.log(subtotais(carrinho));
console.log(itensLevados(carrinho));
console.log(totalCarrinho(carrinho));
