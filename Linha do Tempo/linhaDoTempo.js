const perguntas = [
    {
      texto: "1. ONDE E QUANDO TEVE INÍCIO A REVOLUÇÃO INDUSTRIAL?",
      opcoes: [
        "a) França, no século XVII",
        "b) Estados Unidos, no século XIX",
        "c) Inglaterra, no século XVIII",
        "d) Alemanha, no século XX"
      ]
    },
    {
      texto: "2. QUAL FOI UMA DAS PRINCIPAIS CAUSAS DA REVOLUÇÃO INDUSTRIAL?",
      opcoes: [
        "a) A criação da internet",
        "b) O desenvolvimento da agricultura mecanizada",
        "c) O fim da escravidão na Europa",
        "d) O fim na Europa"
      ]
    },
    {
      texto: "3. QUAL DAS INVENÇÕES A SEGUIR ESTÁ LISTADA NO SITE COMO UM MARCO DA REVOLUÇÃO INDUSTRIAL?",
      opcoes: [
        "a) Rádio",
        "b) Avião",
        "c) Máquina a vapor",
        "d) Satélite"
      ]
    },
    {
      texto: "4. SEGUNDO O SITE, QUAL FOI UMA DAS CONSEQUÊNCIAS NEGATIVAS DA REVOLUÇÃO INDUSTRIAL?",
      opcoes: [
        "a) Crescimento sustentável das cidades",
        "b) Melhoria nas condições de trabalho",
        "c) Aumento da poluição e exploração da mão de obra",
        "d) Expansão da democracia"
      ]
    },
    {
      texto: "5. QUAIS SETORES SOFRERAM GRANDES MUDANÇAS DURANTE A REVOLUÇÃO INDUSTRIAL, DE ACORDO COM O SITE?",
      opcoes: [
        "a) Moda e turismo",
        "b) Têxtil, transporte e comunicação",
        "c) Saúde e esportes",
        "d) Música e cinema"
      ]
    }
  ];
  
  let indiceAtual = 0;
  
  document.getElementById("btn-abrir").addEventListener("click", () => {
    document.getElementById("tela-inicial").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    carregarPergunta();
  });
  
  document.getElementById("btn-proximo").addEventListener("click", () => {
    if (indiceAtual < perguntas.length - 1) {
      indiceAtual++;
      carregarPergunta();
    }
  });
  
  document.getElementById("btn-anterior").addEventListener("click", () => {
    if (indiceAtual > 0) {
      indiceAtual--;
      carregarPergunta();
    }
  });
  
  function carregarPergunta() {
    const perguntaEl = document.getElementById("pergunta");
    const opcoesEl = document.getElementById("opcoes");
  
    perguntaEl.textContent = perguntas[indiceAtual].texto;
    opcoesEl.innerHTML = "";
  
    perguntas[indiceAtual].opcoes.forEach(opcao => {
      const div = document.createElement("div");
      div.classList.add("opcao");
      div.innerHTML = `<input type="checkbox"> ${opcao}`;
      opcoesEl.appendChild(div);
    });
  
    // controla botões
    document.getElementById("btn-anterior").disabled = indiceAtual === 0;
    document.getElementById("btn-proximo").textContent = 
      indiceAtual === perguntas.length - 1 ? "Finalizar" : "Próxima";
  }
  