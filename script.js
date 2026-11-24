// ---------- Elementos da página ----------
const campoBusca = document.getElementById("campo-busca");
const temaDetectado = document.getElementById("tema-detectado");
const areaTemas = document.getElementById("temas");
const areaResultados = document.getElementById("resultados");

let temaSelecionado = "Todos";

// ---------- Funções de apoio ----------

// Deixa o texto minúsculo e sem acentos: "Demissão" vira "demissao"
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Dá uma pontuação para um direito de acordo com o que a pessoa digitou
function calcularPontos(direito, consulta) {
  let pontos = 0;

  // Palavras-chave valem mais (3 pontos cada)
  for (const palavra of direito.palavras) {
    if (consulta.includes(normalizar(palavra))) {
      pontos += 3;
    }
  }

  // Cada palavra digitada (com 5 letras ou mais) que aparece no título ou na explicação vale 1 ponto
  const textoDoDireito = normalizar(direito.titulo + " " + direito.simples);
  const palavrasDigitadas = consulta.split(" ");

  for (const palavra of palavrasDigitadas) {
    if (palavra.length >= 5 && textoDoDireito.includes(palavra)) {
      pontos += 1;
    }
  }

  return pontos;
}

// Descobre qual tema somou mais pontos
function descobrirTema(resultados) {
  const pontosPorTema = {};

  for (const item of resultados) {
    const tema = item.direito.tema;
    pontosPorTema[tema] = (pontosPorTema[tema] || 0) + item.pontos;
  }

  let melhorTema = null;
  let maiorPontuacao = 0;

  for (const tema in pontosPorTema) {
    if (pontosPorTema[tema] > maiorPontuacao) {
      maiorPontuacao = pontosPorTema[tema];
      melhorTema = tema;
    }
  }

  return melhorTema;
}

// ---------- Leitura em voz alta ----------
function ouvir(direito) {
  // Se já estiver falando, para
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
    return;
  }

  const texto = direito.titulo + ". " + direito.simples + " O que fazer: " + direito.oQueFazer;
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  fala.rate = 0.95;
  speechSynthesis.speak(fala);
}

// ---------- Mostrar na tela ----------
function criarCartao(direito) {
  const cartao = document.createElement("article");
  cartao.className = "cartao";

  cartao.innerHTML = `
    <span class="etiqueta">${direito.tema}</span>
    <h2>${direito.titulo}</h2>
    <p class="simples">${direito.simples}</p>
    <p class="o-que-fazer"><strong>O que fazer:</strong> ${direito.oQueFazer}</p>
    <details>
      <summary>Ver na lei: ${direito.artigo}</summary>
      <blockquote>"${direito.original}"</blockquote>
    </details>
    <button class="btn-ouvir">🔊 Ouvir</button>
  `;

  cartao.querySelector(".btn-ouvir").addEventListener("click", function () {
    ouvir(direito);
  });

  return cartao;
}

function mostrarDireitos(lista) {
  areaResultados.innerHTML = "";

  if (lista.length === 0) {
    areaResultados.innerHTML = `
      <p class="sem-resultado">
        Não encontramos nada sobre isso ainda. Tente com outras palavras
        ou procure a Defensoria Pública do seu estado.
      </p>`;
    return;
  }

  for (const direito of lista) {
    areaResultados.appendChild(criarCartao(direito));
  }
}

// ---------- Busca + filtro ----------
function atualizar() {
  const consulta = normalizar(campoBusca.value.trim());

  // Primeiro aplica o filtro de tema
  let lista = DIREITOS;
  if (temaSelecionado !== "Todos") {
    lista = lista.filter(function (direito) {
      return direito.tema === temaSelecionado;
    });
  }

  // Sem texto digitado: mostra tudo do tema escolhido
  if (consulta === "") {
    temaDetectado.textContent = "";
    mostrarDireitos(lista);
    return;
  }

  // Com texto: calcula os pontos, remove quem tem zero e ordena do maior para o menor
  const resultados = lista
    .map(function (direito) {
      return { direito: direito, pontos: calcularPontos(direito, consulta) };
    })
    .filter(function (item) {
      return item.pontos > 0;
    })
    .sort(function (a, b) {
      return b.pontos - a.pontos;
    });

  const tema = descobrirTema(resultados);
  temaDetectado.textContent = tema ? "Parece que sua dúvida é sobre: " + tema : "";

  mostrarDireitos(resultados.map(function (item) {
    return item.direito;
  }));
}

// ---------- Botões de tema ----------
function criarBotoesDeTema() {
  const temas = ["Todos"];
  for (const direito of DIREITOS) {
    if (!temas.includes(direito.tema)) {
      temas.push(direito.tema);
    }
  }

  for (const tema of temas) {
    const botao = document.createElement("button");
    botao.textContent = tema;
    if (tema === temaSelecionado) {
      botao.classList.add("ativo");
    }

    botao.addEventListener("click", function () {
      temaSelecionado = tema;
      areaTemas.querySelectorAll("button").forEach(function (b) {
        b.classList.remove("ativo");
      });
      botao.classList.add("ativo");
      atualizar();
    });

    areaTemas.appendChild(botao);
  }
}

// ---------- Acessibilidade ----------
let tamanhoFonte = 18;

function mudarFonte(valor) {
  tamanhoFonte = Math.min(26, Math.max(14, tamanhoFonte + valor));
  document.documentElement.style.setProperty("--tamanho-fonte", tamanhoFonte + "px");
}

document.getElementById("aumentar-fonte").addEventListener("click", function () {
  mudarFonte(2);
});

document.getElementById("diminuir-fonte").addEventListener("click", function () {
  mudarFonte(-2);
});

document.getElementById("contraste").addEventListener("click", function () {
  const ativo = document.body.classList.toggle("alto-contraste");
  this.setAttribute("aria-pressed", ativo);
});

// ---------- Início ----------
campoBusca.addEventListener("input", atualizar);
criarBotoesDeTema();
atualizar();
