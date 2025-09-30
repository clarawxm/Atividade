// Gerador de Problemas
document.getElementById('gerarProblema').addEventListener('click', function() {
    const nivel = document.getElementById('nivel').value;
    const tipo = document.getElementById('tipo').value;
    const output = document.getElementById('problemaResultado');
  
    let problema = "", resposta = "", explicacao = "";
  
    // Problemas por nível e tipo
    if (nivel === "facil") {
      if (tipo === "equilatero") {
        problema = "Um triângulo equilátero tem lados de 5 cm. Qual é o perímetro?";
        resposta = "15 cm";
        explicacao = "Todos os lados são iguais: 5 + 5 + 5 = 15 cm.";
      } 
      else if (tipo === "isoceles") {
        problema = "Um triângulo isósceles tem dois lados de 6 cm e base de 4 cm. Qual é o perímetro?";
        resposta = "16 cm";
        explicacao = "Perímetro = 6 + 6 + 4 = 16 cm.";
      }
      else if (tipo === "escaleno") {
        problema = "Um triângulo escaleno tem lados de 3 cm, 4 cm e 5 cm. Qual é o perímetro?";
        resposta = "12 cm";
        explicacao = "Perímetro = 3 + 4 + 5 = 12 cm.";
      }
      else if (tipo === "retangulo") {
        problema = "Um triângulo retângulo tem catetos de 3 cm e 4 cm. Qual é o perímetro?";
        resposta = "12 cm";
        explicacao = "Primeiro encontre a hipotenusa: √(3² + 4²) = 5 cm. Perímetro = 3 + 4 + 5 = 12 cm.";
      }
    } 
    else if (nivel === "medio") {
      if (tipo === "equilatero") {
        problema = "Um triângulo equilátero tem altura de 8,66 cm. Qual é o comprimento dos lados?";
        resposta = "10 cm";
        explicacao = "Altura = (lado × √3)/2 → 8,66 = (lado × 1,732)/2 → lado = 10 cm.";
      }
      else if (tipo === "isoceles") {
        problema = "Um triângulo isósceles tem base de 10 cm e lados iguais de 13 cm. Qual é a altura?";
        resposta = "12 cm";
        explicacao = "Altura = √(13² - 5²) = √(169 - 25) = √144 = 12 cm.";
      }
      else if (tipo === "escaleno") {
        problema = "Um triângulo escaleno tem lados de 7 cm, 8 cm e 9 cm. Qual é a área?";
        resposta = "26,83 cm²";
        explicacao = "Fórmula de Heron: s = (7+8+9)/2 = 12 → A = √[12×5×4×3] ≈ 26,83 cm².";
      }
      else if (tipo === "retangulo") {
        problema = "Um triângulo retângulo tem catetos de 6 cm e 8 cm. Qual é a hipotenusa?";
        resposta = "10 cm";
        explicacao = "Teorema de Pitágoras: h² = 6² + 8² = 36 + 64 = 100 → h = 10 cm.";
      }
    } 
    else if (nivel === "dificil") {
      if (tipo === "equilatero") {
        problema = "Um triângulo equilátero tem área de 15,59 cm². Qual é o comprimento dos lados?";
        resposta = "6 cm";
        explicacao = "Área = (lado² × √3)/4 → 15,59 = (lado² × 1,732)/4 → lado² = 36 → lado = 6 cm.";
      }
      else if (tipo === "isoceles") {
        problema = "Um triângulo isósceles tem área de 60 cm² e base de 10 cm. Qual é a altura?";
        resposta = "12 cm";
        explicacao = "Área = (base × altura)/2 → 60 = (10 × altura)/2 → altura = 12 cm.";
      }
      else if (tipo === "escaleno") {
        problema = "Um triângulo escaleno tem lados de 5 cm, 6 cm e 7 cm. Qual é o raio da circunferência inscrita?";
        resposta = "1,48 cm";
        explicacao = "Fórmula de Heron: s = 9 → A = √[9×4×3×2] = √216 ≈ 14,7 cm². Raio = A/s ≈ 14,7/9 ≈ 1,48 cm.";
      }
      else if (tipo === "retangulo") {
        problema = "Em um triângulo retângulo, a hipotenusa mede 13 cm e um cateto mede 5 cm. Qual é a área?";
        resposta = "30 cm²";
        explicacao = "Outro cateto = √(13² - 5²) = √(169 - 25) = √144 = 12 cm. Área = (5 × 12)/2 = 30 cm².";
      }
    }
  
    // Exibir o problema
    output.innerHTML = `
      <h3> Problema:</h3>
      <p>${problema}</p>
      <label for="respostaUsuario"> Sua resposta:</label>
      <input type="text" id="respostaUsuario" placeholder="Digite sua resposta aqui" />
      <button id="verResposta">Ver Resposta</button>
      <div id="resultado"></div>
    `;
  
    // Adicionar evento para verificar resposta
    document.getElementById('verResposta').addEventListener('click', function() {
      const respostaUsuario = document.getElementById('respostaUsuario').value.trim();
      const resultadoDiv = document.getElementById('resultado');
  
      if (respostaUsuario === "") {
        resultadoDiv.innerHTML = "<p style='color:red'> Digite sua resposta antes de continuar!</p>";
        return;
      }
  
      const respostaCorreta = resposta.replace(",", ".").toLowerCase();
      const respostaDigitada = respostaUsuario.replace(",", ".").toLowerCase();
  
      const correta = respostaDigitada === respostaCorreta;
  
      resultadoDiv.innerHTML = `
        <h3>${correta ? "✅ Correto!" : "❌ Incorreto."}</h3>
        <p><strong>Resposta correta:</strong> ${resposta}</p>
        <h3> Explicação:</h3>
        <p>${explicacao}</p>
      `;
    });
  });
  
  // Formulário de Feedback
  document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const mensagem = document.getElementById('mensagem').value;
    
    if (nome && mensagem) {
      alert('Obrigado pelo seu feedback, ' + nome + '!');
      document.getElementById('feedbackForm').reset();
    } else {
      alert('Por favor, preencha todos os campos do formulário.');
    }
  });
  
  // Scroll suave para as seções
  document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });