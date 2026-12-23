import axios from "axios";

const containerVideos = document.querySelector(".videos__container");
const barraDePesquisa = document.querySelector(".pesquisar__input");
const botoesCategoria = document.querySelectorAll(".superior__item");

function criarCardVideo(video) {
  if (!video.categoria) {
    throw new Error("Vídeo não tem categoria");
  }

  return `
    <li class="videos__item">
      <iframe src="${video.url}" title="${video.titulo}" frameborder="0" allowfullscreen></iframe>
      <div class="descricao-video">
        <img class="img-canal" src="${video.imagem}" alt="Logo do Canal">
        <h3 class="titulo-video">${video.titulo}</h3>
        <p class="titulo-canal">${video.descricao}</p>
        <p class="categoria" hidden>${video.categoria}</p>
      </div>
    </li>
  `;
}

async function buscarEMostrarVideos() {
  const urlVideos = import.meta.env.PROD 
  ? "https://gist.githubusercontent.com/antonio-evaldo/e8a63621b51c883931eb3fa3a3eca990/raw/12f5c46ee6dd00d03c051adadaf341e06452cea0/videos.txt"
  : "/videos";

  try {
    const busca = await axios.get(urlVideos);
    containerVideos.innerHTML = busca.data.map(criarCardVideo).join("");
  } catch (error) {
    containerVideos.innerHTML = `<p>Houve um erro ao carregar os vídeos: ${error}</p>`;
  }
}

function mostrarSomente(condicao) {
  for (const video of document.querySelectorAll(".videos__item")) {
    video.style.display = condicao(video) ? "block" : "none";
  }
}

barraDePesquisa.addEventListener("input", () => {
  const filtro = barraDePesquisa.value.toLowerCase();
  mostrarSomente((video) =>
    video.querySelector(".titulo-video").textContent.toLowerCase().includes(filtro)
  );
});

botoesCategoria.forEach((botao) => {
  botao.addEventListener("click", () => {
    const filtro = botao.getAttribute("name").toLowerCase();
    mostrarSomente(
      (video) =>
        filtro === "tudo" ||
        video.querySelector(".categoria").textContent.toLowerCase().includes(filtro)
    );
  });
});

buscarEMostrarVideos();