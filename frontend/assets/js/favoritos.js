const imagem = document.getElementById("meuFavorito");

imagem.addEventListener("click", () => {
  // Verifica a imagem atual e altera para a outra
  if (imagem.src.includes("coracaov.png")) {
    imagem.src = "./assets/img/coracaovazio.png";
  } else {
    imagem.src = "./assets/img/coracaov.png";
  }
});
