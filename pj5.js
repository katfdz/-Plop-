let sonido1, sonido2;
let explotadas = 0;
let total = 8;

function setup() {
  noCanvas();
  sonido1 = loadSound('sonidos/boop.mp3');
  sonido2 = loadSound('sonidos/burbujas.mp3');
  sonido1.playMode('restart');
  sonido2.playMode('restart');
  select('#burbuja1').mousePressed(function() { explotar(select('#burbuja1')); });
  select('#burbuja2').mousePressed(function() { explotar(select('#burbuja2')); });
  select('#burbuja3').mousePressed(function() { explotar(select('#burbuja3')); });
  select('#burbuja4').mousePressed(function() { explotar(select('#burbuja4')); });
  select('#burbuja5').mousePressed(function() { explotar(select('#burbuja5')); });
  select('#burbuja6').mousePressed(function() { explotar(select('#burbuja6')); });
  select('#burbuja7').mousePressed(function() { explotar(select('#burbuja7')); });
  select('#burbuja8').mousePressed(function() { explotar(select('#burbuja8')); });
}

function draw() {
}

function explotar(burbuja) {
  userStartAudio();
  sonido1.play();
  burbuja.addClass('explotar');
  explotadas = explotadas + 1;

  if (explotadas == total) {
    select('#burbujero').addClass('visible');
    sonido2.play();
    setTimeout(reiniciar, 3000);
  }
}

function reiniciar() {
  select('#burbujero').removeClass('visible');
  explotadas = 0;
  crearBurbujaNueva();
  crearBurbujaNueva();
  crearBurbujaNueva();
  total = total + 3;

  let todas = selectAll('.flex-container > div');
  for (let burbuja of todas) {
    burbuja.removeClass('explotar');
    burbuja.addClass('random');
    burbuja.position(random(20, windowWidth - 260), random(20, windowHeight - 260));
  }
}

function windowResized() {
  let todas = selectAll('.flex-container > div.random');
  for (let burbuja of todas) {
    burbuja.position(random(20, windowWidth - 260), random(20, windowHeight - 260));
  }
}

function crearBurbujaNueva() {
  let contenedor = select('.flex-container');
  let nueva = createDiv();
  let imagen = createImg('img/burbuja.png', 'burbuja');
  nueva.parent(contenedor);
  imagen.parent(nueva);
  nueva.mousePressed(function() { explotar(nueva); });
}