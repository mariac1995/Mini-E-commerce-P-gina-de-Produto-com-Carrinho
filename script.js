// Funcionalidade simples de carrinho usando localStorage:

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const botao = document.querySelector(".btn");

const atualizarCarrinho = () => {
  console.log("Itens no carrinho:", carrinho.length);
};

botao.addEventListener("click", () => {
  const produto = {
    nome: document.querySelector("h1").textContent,
    preco: parseFloat(
      document.querySelector(".price").textContent.replace("R$", "")
    ),
    imagem: document.querySelector("img").src,
  };

  carrinho.push(produto);

  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  alert(`Produto adicionado! Total de itens: ${carrinho.length}`);

  atualizarCarrinho();
});

// Inicialização:
atualizarCarrinho();
