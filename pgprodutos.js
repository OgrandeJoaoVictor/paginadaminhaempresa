// Rolagem automática de todos os carrosséis
function autoScrollAll(selectors, speed = 1) {
  selectors.forEach(selector => {
    const container = document.querySelector(selector);
    if (!container) return;

    let scrollAmount = 0;
    setInterval(() => {
      scrollAmount += speed;
      container.scrollLeft += speed;
      if (scrollAmount >= container.scrollWidth - container.clientWidth) {
        scrollAmount = 0;
        container.scrollLeft = 0;
      }
    }, 30);
  });
}

// Scroll manual com botões
document.addEventListener("DOMContentLoaded", () => {
  autoScrollAll([
    ".produtos-scroll"
  ]);

  document.querySelectorAll(".scroll-btn").forEach(button => {
    button.addEventListener("click", () => {
      const container = button.parentElement.querySelector(".produtos-scroll");
      const scrollAmount = 300;
      if (button.textContent.includes("‹") || button.id.includes("left")) {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    });
  });
});

// Seleciona o container dos cards da seção Receitas Nestlé
const receitasScroll = document.getElementById('receitas-scroll');

let scrollSpeed = 1; // pixels por frame (ajuste para mais rápido ou mais devagar)
let autoScrollInterval;
let isHovered = false;

function startAutoScroll() {
  autoScrollInterval = setInterval(() => {
    if (!isHovered) {
      // Incrementa scrollLeft para rolar para a direita
      receitasScroll.scrollLeft += scrollSpeed;

      // Se chegar no final, volta para o começo suave
      if (receitasScroll.scrollLeft >= receitasScroll.scrollWidth - receitasScroll.clientWidth) {
        receitasScroll.scrollLeft = 0;
      }
    }
  }, 20); // intervalo em ms, 20ms é aproximadamente 50fps
}

function stopAutoScroll() {
  clearInterval(autoScrollInterval);
}

// Começa a rolagem automática ao carregar script
startAutoScroll();

// Pausa rolagem ao passar mouse
receitasScroll.addEventListener('mouseenter', () => {
  isHovered = true;
});

// Retoma rolagem ao tirar o mouse
receitasScroll.addEventListener('mouseleave', () => {
  isHovered = false;
});




