const carrinho = [
  { nome: "Caderno", preco: 18.5, qtd: 3 },
  { nome: "Caneta", preco: 4, qtd: 10 },
  { nome: "Mochila", preco: 150, qtd: 1 },
  { nome: "Calculadora", preco: 80, qtd: 0 },
  { nome: "Fone", preco: 95, qtd: 2 }
];

// 1) map: calcula o subtotal de cada item (preco * qtd)
const subtotais = itens => itens.map(i => i.preco * i.qtd);


// 2) filter: retorna apenas os itens com quantidade maior que zero
const itensLevados = itens => itens.filter(i => i.qtd > 0);


// 3) reduce: soma os subtotais para calcular o total do carrinho
const totalCarrinho = itens => itens.reduce((total, i) => total + (i.preco * i.qtd), 0);


// Exibe os resultados na página
const mostrar = (id, linhas) => {
  document.getElementById(id).innerHTML = linhas.map(l => "<li>" + l + "</li>").join("");
};


mostrar("subtotais", subtotais(carrinho).map((v, i) => carrinho[i].nome + ": R$ " + v.toFixed(2)));
mostrar("levados", itensLevados(carrinho).map(i => i.nome + " (" + i.qtd + ")"));
document.getElementById("total").textContent = "R$ " + totalCarrinho(carrinho).toFixed(2);

console.log(subtotais(carrinho));
console.log(itensLevados(carrinho));
console.log(totalCarrinho(carrinho));
