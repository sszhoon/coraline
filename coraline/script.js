let faseAtual = 1;
let olhosColetados = 0;
let tempoRestante = 10;
let temporizadorInterval;

const btnIniciar = document.getElementById("btn-iniciar");
const btnAvancar = document.getElementById("btn-avancar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnReiniciarAlt = document.getElementById("btn-reiniciar-alt");

const telas = document.querySelectorAll(".tela");
const salas = document.querySelectorAll(".sala");
const falaArea = document.getElementById("fala-area");
const infoFase = document.getElementById("info-fase");
const eyesCounter = document.getElementById("eyes-counter");

const outraMae = document.getElementById("outra-mae");

function mostrarTela(id) {
  telas.forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

function mostrarSala(id) {
  salas.forEach(s => s.classList.remove("ativa-sala"));
  document.getElementById(id).classList.add("ativa-sala");
}

function falar(texto) {
  falaArea.textContent = texto;
}

function atualizarContador() {
  eyesCounter.textContent = `👁️ ${olhosColetados} / 3`;
}

// inicio

btnIniciar.addEventListener("click", () => {
  mostrarTela("tela-jogo");
  mostrarSala("sala-1");
  falar("Encontre todos os olhos escondidos...");
  infoFase.textContent = "Fase 1: Crianças Fantasmas";
  iniciarFase1();
});

// sala 1

function iniciarFase1() {
  const cena = document.getElementById("cena-olhos");
  cena.innerHTML = "";
  btnAvancar.disabled = true;

  for (let i = 0; i < 3; i++) {
    const olho = document.createElement("div");
    olho.classList.add("olho");
    olho.style.top = Math.random() * 200 + "px";
    olho.style.left = Math.random() * 300 + "px";
    cena.appendChild(olho);

    olho.addEventListener("click", () => {
      olho.remove();
      olhosColetados++;
      atualizarContador();
      if (olhosColetados === 3) {
        falar("Você encontrou todos! Avance para a próxima sala.");
        btnAvancar.disabled = false;
      }
    });
  }
}

// sala 2

function iniciarFase2() {
  const teclas = document.querySelectorAll(".tecla");
  const melodiaDisplay = document.getElementById("melodia-display");
  btnAvancar.disabled = true;

  const notas = ["DO", "RE", "MI", "FA", "SOL", "LA", "SI"];
  let sequencia = [];
  for (let i = 0; i < 4; i++) {
    sequencia.push(notas[Math.floor(Math.random() * notas.length)]);
  }

  let posicao = 0;
  let mostrando = true;

  function mostrarSequencia() {
    mostrando = true;
    melodiaDisplay.textContent = "Observe a sequência...";
    let i = 0;
    const intervalo = setInterval(() => {
      if (i < sequencia.length) {
        const tecla = document.querySelector(`.tecla[data-note='${sequencia[i]}']`);
        tecla.classList.add("active");
        setTimeout(() => tecla.classList.remove("active"), 400);
        i++;
      } else {
        clearInterval(intervalo);
        mostrando = false;
        melodiaDisplay.textContent = "Toque a sequência!";
      }
    }, 600);
  }

  mostrarSequencia();

  teclas.forEach(tecla => {
    tecla.addEventListener("click", () => {
      if (mostrando) return;
      const nota = tecla.getAttribute("data-note");
      document.getElementById("audio-" + nota).play();

      if (nota === sequencia[posicao]) {
        posicao++;
        if (posicao === sequencia.length) {
          falar("Excelente! Você acertou a melodia!");
          btnAvancar.disabled = false;
        }
      } else {
        falar("Você errou! Tente novamente.");
        posicao = 0;
        setTimeout(mostrarSequencia, 1000);
      }
    });
  });
}

// sala 3

function iniciarFase3() {
  const grid = document.getElementById("grid-balas");
  grid.innerHTML = "";
  btnAvancar.disabled = true;

  const premio = Math.floor(Math.random() * 8);
  for (let i = 0; i < 8; i++) {
    const box = document.createElement("div");
    box.classList.add("box-bala");
    box.textContent = "🎁";
    grid.appendChild(box);

    box.addEventListener("click", () => {
      if (i === premio) {
        box.textContent = "👁️";
        falar("Você encontrou o olho escondido!");
        olhosColetados++;
        atualizarContador();
        btnAvancar.disabled = false;
      } else {
        falar("Caixa errada! Tente outra...");
      }
    });
  }
}

// sala 4

function iniciarFase4() {
  const ratinhos = document.querySelectorAll(".mice");
  btnAvancar.disabled = true;
  const ordem = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  let pos = 0;
  let mostrando = true;

  function mostrarRatinhos() {
    mostrando = true;
    falar("Observe os ratinhos...");
    let i = 0;
    const intervalo = setInterval(() => {
      if (i < ordem.length) {
        ratinhos[ordem[i]].classList.add("pulse");
        setTimeout(() => ratinhos[ordem[i]].classList.remove("pulse"), 400);
        i++;
      } else {
        clearInterval(intervalo);
        mostrando = false;
        falar("Clique nos ratinhos na mesma ordem!");
      }
    }, 600);
  }

  mostrarRatinhos();

  ratinhos.forEach((ratinho, idx) => {
    ratinho.addEventListener("click", () => {
      if (mostrando) return;
      if (idx === ordem[pos]) {
        pos++;
        if (pos === ordem.length) {
          falar("Muito bem! Você acertou a sequência!");
          btnAvancar.disabled = false;
        }
      } else {
        falar("Errou! Observe novamente...");
        pos = 0;
        setTimeout(mostrarRatinhos, 1000);
      }
    });
  });
}

// sala 5

function iniciarFase5() {
  const olhosArea = document.getElementById("olhos-mae-area");
  olhosArea.innerHTML = "";
  btnAvancar.disabled = true;
  falar("Clique nos olhos antes que o tempo acabe!");
  infoFase.textContent = "Fase Final: Outra Mãe";
  outraMae.style.display = "block";

  let olhosRestantes = 5;
  tempoRestante = 10;
  atualizarTemporizador();
  iniciarTemporizador();

  for (let i = 0; i < olhosRestantes; i++) {
    const botao = document.createElement("div");
    botao.classList.add("olho-mae");
    olhosArea.appendChild(botao);

    botao.style.top = Math.random() * 200 + "px";
    botao.style.left = Math.random() * 300 + "px";

    const movimentoInterval = setInterval(() => {
      botao.style.top = Math.random() * 200 + "px";
      botao.style.left = Math.random() * 300 + "px";

      botao.style.opacity = 0;
      setTimeout(() => (botao.style.opacity = 1), 100);
    }, Math.random() * 800 + 400);

    botao.addEventListener("click", () => {
      botao.remove();
      clearInterval(movimentoInterval);
      olhosRestantes--;
      if (olhosRestantes === 0) {
        pararTemporizador();
        falar("Você derrotou a Outra Mãe!");
        btnAvancar.disabled = false;
      }
    });
  }
}

function iniciarTemporizador() {
  const hud = document.getElementById("hud");
  let temporizadorEl = document.getElementById("temporizador");
  if (!temporizadorEl) {
    temporizadorEl = document.createElement("p");
    temporizadorEl.id = "temporizador";
    hud.appendChild(temporizadorEl);
  }
  temporizadorInterval = setInterval(() => {
    tempoRestante--;
    atualizarTemporizador();
    if (tempoRestante <= 0) {
      pararTemporizador();
      mostrarTela("tela-final-alternativo");
    }
  }, 1000);
}

function pararTemporizador() {
  clearInterval(temporizadorInterval);
}

function atualizarTemporizador() {
  const el = document.getElementById("temporizador");
  if (el) el.textContent = `⏳ ${tempoRestante}s`;
}

// final

btnAvancar.addEventListener("click", () => {
  faseAtual++;
  falar("");
  if (faseAtual === 2) {
    mostrarSala("sala-2");
    infoFase.textContent = "Fase 2: Outro Pai";
    iniciarFase2();
  } else if (faseAtual === 3) {
    mostrarSala("sala-3");
    infoFase.textContent = "Fase 3: Miss Spink & Forcible";
    iniciarFase3();
  } else if (faseAtual === 4) {
    mostrarSala("sala-4");
    infoFase.textContent = "Fase 4: Circo dos Ratinhos";
    iniciarFase4();
  } else if (faseAtual === 5) {
    mostrarSala("sala-5");
    iniciarFase5();
  } else {
    mostrarTela("tela-final");
    document.getElementById("final-olhos").textContent = `Olhos coletados: ${olhosColetados}/3`;
  }
});

btnReiniciar.addEventListener("click", () => location.reload());
btnReiniciarAlt.addEventListener("click", () => location.reload());