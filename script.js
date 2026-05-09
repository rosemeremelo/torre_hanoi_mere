const N = 5;
const DISK_COLORS = ["#ff6b6b", "#ffa94d", "#69db7c", "#4dabf7", "#da77f2"];
const DISK_WIDTHS_PCT = [88, 72, 56, 40, 26];

let towers, selected, moves, gameOver;

function initGame() {
  //towers = [[4,3,2,1,0],[],[]];
  towers = [[0, 1, 2, 3, 4], [], []];
  selected = null;
  moves = 0;
  gameOver = false;
  document.getElementById("moves").textContent = 0;
  document.getElementById("win-overlay").classList.remove("show");
  setHint("Clique em uma torre para selecionar o disco do topo", "");
  render();
}

function render() {
  for (let t = 0; t < 3; t++) {
    const stack = document.getElementById("stack-" + t);
    const col = document.getElementById("col-" + t);
    stack.innerHTML = ""; // Limpa a torre no HTML
    col.classList.remove("can-drop");

    // Lógica para brilhar a torre se o movimento for válido
    if (selected !== null && selected !== t) {
      const srcTop = towers[selected][0]; // CORREÇÃO: O topo agora é o índice 0
      const dstTop = towers[t].length > 0 ? towers[t][0] : Infinity; // CORREÇÃO: O topo é o índice 0
      if (srcTop < dstTop) col.classList.add("can-drop");
    }

    // CORREÇÃO: Desenhamos do final do array para o início.
    // O último elemento do array (o maior, ex: 4) é desenhado primeiro (fica na base HTML).
    // O primeiro elemento do array (o menor, 0) é desenhado por último (fica no topo HTML).
    for (let i = towers[t].length - 1; i >= 0; i--) {
      const diskIdx = towers[t][i];
      const d = document.createElement("div");
      d.className = "disk";
      const isTop = i === 0; // O topo é o índice 0

      d.style.width = DISK_WIDTHS_PCT[diskIdx] + "%";
      d.style.background = DISK_COLORS[diskIdx];
      d.style.boxShadow = "inset 0 -3px 0 rgba(0,0,0,0.2)";

      if (isTop && selected === t) d.classList.add("selected");

      stack.appendChild(d); // Adiciona normalmente, empilhando visualmente
    }
  }
}
/*
function render() {
  for (let t = 0; t < 3; t++) {
    const stack = document.getElementById("stack-" + t);
    const col = document.getElementById("col-" + t);
    stack.innerHTML = "";
    col.classList.remove("can-drop");

    if (selected !== null && selected !== t) {
      const srcTop = towers[selected][towers[selected].length - 1];
      const dstTop =
        towers[t].length > 0 ? towers[t][towers[t].length - 1] : Infinity;
      if (srcTop < dstTop) col.classList.add("can-drop");
    }

    towers[t]
      .slice()
      .reverse()
      .forEach((diskIdx, revPos) => {
        const pos = towers[t].length - 1 - revPos;
        const d = document.createElement("div");
        d.className = "disk";
        const isTop = pos === towers[t].length - 1;
        d.style.width = DISK_WIDTHS_PCT[diskIdx] + "%";
        d.style.background = DISK_COLORS[diskIdx];
        d.style.boxShadow = "inset 0 -3px 0 rgba(0,0,0,0.2)";
        if (isTop && selected === t) d.classList.add("selected");
        stack.insertBefore(d, stack.firstChild);
      });
  }
}
*/
function handleTowerClick(t) {
  if (gameOver) return;

  if (selected === null) {
    if (towers[t].length === 0) {
      setHint("Torre vazia — escolha uma torre com discos.", "error");
      return;
    }
    selected = t;
    setHint(
      "Torre " +
        "ABC"[t] +
        " selecionada. Clique no destino (ou aqui para cancelar).",
      "",
    );
    render();
  } else {
    if (selected === t) {
      selected = null;
      setHint("Seleção cancelada.", "");
      render();
      return;
    }
    const top = towers[selected][towers[selected].length - 1];
    const dstTop =
      towers[t].length > 0 ? towers[t][towers[t].length - 1] : Infinity;
    if (top < dstTop) {
      towers[t].push(towers[selected].pop());
      moves++;
      document.getElementById("moves").textContent = moves;
      selected = null;
      render();
      if (towers[2].length === N) {
        gameOver = true;
        setTimeout(showWin, 250);
      } else {
        setHint("Clique em uma torre para selecionar o disco do topo", "");
      }
    } else {
      setHint(
        "Movimento inválido! Um disco maior não pode cobrir um menor.",
        "error",
      );
      selected = null;
      render();
    }
  }
}

function showWin() {
  const opt = Math.pow(2, N) - 1;
  const extra = moves - opt;
  let msg;
  if (moves === opt) {
    msg = `Você usou <strong>${moves} movimentos</strong> — solução ótima perfeita! 🎯`;
  } else {
    msg = `Você usou <strong>${moves} movimentos</strong>.<br>O mínimo possível é <strong>${opt}</strong> (${extra} a mais).`;
  }
  document.getElementById("win-msg").innerHTML = msg;
  document.getElementById("win-overlay").classList.add("show");
}

function setHint(msg, type) {
  const el = document.getElementById("hint");
  el.textContent = msg;
  el.className = "hint" + (type ? " " + type : "");
}

initGame();
