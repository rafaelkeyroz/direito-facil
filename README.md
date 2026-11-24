# ⚖️ Direito Fácil

> A lei sem juridiquês, do jeito que a gente fala.

Protótipo de um site que explica os direitos básicos dos brasileiros em linguagem simples. A pessoa conta o que aconteceu ("me mandaram embora", "levei um baculejo", "comprei pela internet") e o site mostra quais direitos ela tem e o que fazer.

🔗 **Acesse:** [link do GitHub Pages]

Projeto da atividade **"Do problema ao protótipo"** (Experiência Prática, Unidade 4).

---

## 🎯 O problema

A Constituição Federal e as leis garantem muitos direitos, mas são escritas em **juridiquês**, uma linguagem técnica que pouca gente entende. Segundo o Inaf 2024, **29% dos brasileiros de 15 a 64 anos são analfabetos funcionais**. Quem mais precisa conhecer seus direitos costuma ser quem tem mais dificuldade de entendê-los.

## 💡 A solução

Um site leve, que funciona no celular, com:

- **Busca por situação:** a pessoa escreve do jeito dela e o site identifica o tema (Trabalho, Consumidor, Abordagem policial…).
- **26 direitos em 7 temas**, explicados em linguagem simples e informal.
- **O texto original da lei** ao lado de cada explicação, para mostrar o "antes e depois" do juridiquês.
- **"O que fazer"**: para onde ir em cada caso (Defensoria Pública, Procon, Ouvidoria do SUS, 190, Disque 100).

### Temas
| Tema | Exemplos |
|---|---|
| Abordagem policial | Não podem te bater, celular, revista, algemas, direito de ficar calado |
| Trabalho | Férias, 13º, aviso prévio, hora extra, FGTS, licença-maternidade |
| Consumidor | Arrependimento em 7 dias, cobrança indevida, produto com defeito |
| Saúde | Atendimento pelo SUS |
| Educação | Escola pública e gratuita |
| Igualdade e liberdade | Racismo é crime, liberdade de expressão |
| Direitos sociais | Moradia, alimentação, advogado de graça |

## ♿ Acessibilidade

- 🔊 **Botão "Ouvir"**: lê o direito em voz alta (Web Speech API, nativa do navegador).
- 🔠 **Aumentar ou diminuir a letra.**
- 🌓 **Modo alto contraste.**
- 🗣️ **Busca com gírias**: entende "baculejo", "enquadro", "zap", "mandaram embora".
- ⌨️ Navegação pelo teclado, com foco visível.

## 🔍 Como a busca funciona

Cada direito em `dados.js` tem uma lista de palavras-chave. Quando a pessoa digita, o `script.js`:

1. **`normalizar()`** deixa o texto minúsculo e sem acentos (`Demissão` vira `demissao`).
2. **`calcularPontos()`** dá **3 pontos** para cada palavra-chave encontrada e **1 ponto** para cada palavra digitada (com 5 letras ou mais) que aparece no título ou na explicação.
3. Ordena os direitos do maior para o menor número de pontos.
4. **`descobrirTema()`** soma os pontos por tema e mostra: *"Parece que sua dúvida é sobre: Trabalho"*.

```
"levei um baculejo"  →  palavra-chave "baculejo" (+3)  →  Abordagem policial
```

## 🛠️ Tecnologias

- **HTML, CSS e JavaScript puro**, sem frameworks nem instalação.
- **Web Speech API** para a leitura em voz alta.
- **GitHub Pages** para a hospedagem gratuita.

## 📁 Estrutura

```
direito-facil/
├── index.html   # estrutura da página
├── style.css    # visual e modo alto contraste
├── script.js    # busca, filtros, voz e acessibilidade
├── dados.js     # a base de direitos
└── README.md
```

> Os dados ficam em `dados.js`, e não em `.json`, para que o site abra com dois cliques no `index.html`. O navegador bloqueia a leitura de arquivos `.json` locais sem um servidor.

## ▶️ Como rodar

1. Baixe ou clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/direito-facil.git
   ```
2. Abra o arquivo `index.html` no navegador.

## ➕ Como adicionar um direito

Copie um bloco em `dados.js` e preencha:

```js
{
  tema: "Consumidor",
  titulo: "Título curto",
  simples: "Explicação em linguagem simples.",
  artigo: "Código de Defesa do Consumidor, art. X",
  original: "Texto original da lei.",
  oQueFazer: "Para onde a pessoa deve ir.",
  palavras: ["palavra", "giria", "sinonimo"]
}
```

As palavras-chave devem ficar sem acentos. Se você criar um tema novo, o botão dele aparece sozinho.

## 🤖 Uso de IA

A IA (Claude) foi usada para:

- gerar o código do site;
- traduzir os artigos da lei para linguagem simples;
- pesquisar decisões recentes, como a do STF sobre acesso a celulares (Tema 977, 2025).

O conteúdo jurídico foi conferido nas fontes oficiais. **O site não usa IA para responder às pessoas**, para que ninguém receba uma informação inventada sobre seus direitos.

## 🚀 Próximos passos

- [ ] Assistente de IA que responde **apenas** com base na lista verificada do site, sempre citando o artigo.
- [ ] Botão "Isso te ajudou?" e registro das buscas sem resultado, para medir o impacto e saber o que falta.
- [ ] Mais temas: previdência (INSS), aluguel, direitos da pessoa idosa e da pessoa com deficiência.
- [ ] Revisão do conteúdo em parceria com cursos de Direito ou com a Defensoria Pública.

## 📚 Fontes

- [Constituição Federal de 1988](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm)
- [Consolidação das Leis do Trabalho (CLT)](https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm)
- [Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)
- [Código de Processo Penal](https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm)
- [Lei 13.869/2019 (Abuso de Autoridade)](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm)
- STF: Súmula Vinculante nº 11 e Tema 977 (ARE 1.042.075)
- Inaf 2024: Indicador de Alfabetismo Funcional

## ⚠️ Aviso

Este site é **informativo** e **não substitui a orientação de um advogado**. Se você não pode pagar, procure a **Defensoria Pública** do seu estado: o atendimento é gratuito.

## 👥 Equipe

- [Nome do integrante]
- [Nome do integrante]
- [Nome do integrante]
