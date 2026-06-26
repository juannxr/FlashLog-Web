const API = "http://localhost:3000/api/products";

const params = new URLSearchParams(window.location.search);

const productId = params.get("id");



console.log("ID do produto: " + productId);

// CARREGAR PRODUTO PARA EDIÇÃO

async function loadProduct() {
  if (!productId) return;

  const response = await fetch(`${API}/${productId}`);

  const product = await response.json();

  const sectionProduto = document.getElementById("produto");

  sectionProduto.innerHTML += `

  <div class="imagem">
        <img src="${product.imagem}" />
      </div>

      <div class="info">
        <h2>${product.nome}</h2>

        <h3>R$ ${product.preco}</h3>

        <p>
         ${product.descricao}
        </p>

    <img class="coracao" id="meuFavorito" src="./assets/img/coracaovazio.png" />

        <button class="comprar">Comprar</button>
      </div>
      `;
  const imagem = document.getElementById("meuFavorito");

  imagem.addEventListener("click", () => {
    // Verifica a imagem atual e altera para a outra
    if (imagem.src.includes("coracaovazio.png")) {
      imagem.src = "./assets/img/coracaov.png";
      
    } else {
      imagem.src = "./assets/img/coracaovazio.png";
    }
  });
}
loadProduct();
