const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Tamaño del grid y canvas
const box = 20;
const canvasSize = 400;

// Viborita
let snake = [];
snake[0] = { x: 9 * box, y: 9 * box };

// Comida
let food = {
  x: Math.floor(Math.random() * (canvasSize / box)) * box,
  y: Math.floor(Math.random() * (canvasSize / box)) * box
};

let direction = null;
let score = 0;

// Control de teclas
document.addEventListener('keydown', cambiarDireccion);

function cambiarDireccion(event) {
  const key = event.key;

  if (key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
  else if (key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
  else if (key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
  else if (key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
}

// Dibujar todo
function dibujarJuego() {
  ctx.clearRect(0, 0, canvasSize, canvasSize);

  // Dibujar la viborita
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? 'lime' : 'green';
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // Dibujar la comida
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x, food.y, box, box);

  // Posición de la cabeza
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === 'LEFT') snakeX -= box;
  if (direction === 'RIGHT') snakeX += box;
  if (direction === 'UP') snakeY -= box;
  if (direction === 'DOWN') snakeY += box;

  // Comer comida
  if (snakeX === food.x && snakeY === food.y) {
    score++;
    food = {
      x: Math.floor(Math.random() * (canvasSize / box)) * box,
      y: Math.floor(Math.random() * (canvasSize / box)) * box
    };
  } else {
    snake.pop();
  }

  // Nueva cabeza
  const nuevaCabeza = { x: snakeX, y: snakeY };

  // Fin del juego: colisión con cuerpo o bordes
  if (
    snakeX < 0 || snakeX >= canvasSize || snakeY < 0 || snakeY >= canvasSize ||
    colision(nuevaCabeza, snake)
  ) {
    clearInterval(juego);
    alert("¡Game Over! Puntuación: " + score);
  }

  snake.unshift(nuevaCabeza);
}

// Función de colisión
function colision(cabeza, cuerpo) {
  return cuerpo.some(segmento => cabeza.x === segmento.x && cabeza.y === segmento.y);
}

// Iniciar juego
const juego = setInterval(dibujarJuego, 100);