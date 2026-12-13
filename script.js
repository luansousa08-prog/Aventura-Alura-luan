const botoesProximo = document.querySelectorAll(".btn-proximo");
const botoesReiniciar = document.querySelectorAll(".btn-reiniciar");
const imagemCena = document.getElementById("imagem-cena");

const imagensPorPasso = {
  "passo-0": "imagens/biblioteca.svg",
  "passo-1": "imagens/rio.svg",
  "passo-2": "imagens/pernambuco.svg",
  "passo-3": "imagens/pista.svg",
  "passo-4": "imagens/biblioteca.svg",
  "passo-5": "imagens/mapa.svg",
  "passo-6": "imagens/floresta.svg",
  "passo-7": "imagens/rio.svg",
  "passo-8": "imagens/floresta.svg",
  "passo-9": "imagens/mapa.svg",
  "passo-10": "imagens/portal.svg",
  "passo-11": "imagens/cidade-perdida.svg"
};

function mostrarPasso(idDoProximoPasso) {
  const passoAtual = document.querySelector(".passo.ativo");
  const proximoPasso = document.getElementById(idDoProximoPasso);

  if (!proximoPasso) return;

  passoAtual.classList.remove("ativo");
  proximoPasso.classList.add("ativo");
  imagemCena.src = imagensPorPasso[idDoProximoPasso] || "imagens/cidade-perdida.svg";
  imagemCena.alt = "Ilustração da etapa " + idDoProximoPasso.replace("-", " ");
}

botoesProximo.forEach((botao) => {
  botao.addEventListener("click", function () {
    const proximoPasso = this.getAttribute("data-proximo");
    mostrarPasso(proximoPasso);
  });
});

botoesReiniciar.forEach((botao) => {
  botao.addEventListener("click", function () {
    const passoAtual = document.querySelector(".passo.ativo");
    passoAtual.classList.remove("ativo");
    document.getElementById("passo-0").classList.add("ativo");
    imagemCena.src = imagensPorPasso["passo-0"];
    imagemCena.alt = "Uma biblioteca antiga com uma carta misteriosa";
  });
});
