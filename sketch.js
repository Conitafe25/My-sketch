let cam;
let shaderEffect;
let gruposColores = [];
let grupoIndex = 0;
let thresholdSlider, noiseSlider;
let captureButton;
let btnRed, btnBlue;

function preload() {
  shaderEffect = loadShader('spray.vert', 'thresholdGroup.frag');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  noStroke();

  cam = createCapture(VIDEO);
  cam.size(1280, 720);
  cam.hide();

  gruposColores = [
    [[252/255, 43/255, 0/255], [243/255, 174/255, 250/255], [1.0, 1.0, 1.0]],
    [[11/255, 0/255, 224/255], [153/255, 183/255, 245/255], [1.0, 1.0, 1.0]]
  ];

  // Botones Red y Blue
  btnRed = createButton("Red");
  btnRed.mousePressed(() => grupoIndex = 0);

  btnBlue = createButton("Blue");
  btnBlue.mousePressed(() => grupoIndex = 1);

  // Sliders
  thresholdSlider = createSlider(0.1, 0.9, 0.5, 0.01);
  noiseSlider = createSlider(0.5, 10, 2, 0.1);

  // Botón Take Picture
  captureButton = createButton("Take Picture");
  captureButton.mousePressed(tomarFoto);

  posicionarControles();
}

function draw() {
  background(255);
  shader(shaderEffect);

  shaderEffect.setUniform('u_tex0', cam);
  shaderEffect.setUniform('u_color1', gruposColores[grupoIndex][0]);
  shaderEffect.setUniform('u_color2', gruposColores[grupoIndex][1]);
  shaderEffect.setUniform('u_color3', gruposColores[grupoIndex][2]);
  shaderEffect.setUniform('u_threshold', thresholdSlider.value());
  shaderEffect.setUniform('u_noiseScale', noiseSlider.value());

  // mantener proporción de la cámara
  let camAspect = cam.width / cam.height;
  let screenAspect = width / height;
  let w, h;

  if (screenAspect > camAspect) {
    h = height;
    w = h * camAspect;
  } else {
    w = width;
    h = w / camAspect;
  }

  plane(w, h);
}

function windowResized() {
  // Solo redimensiona, no crear canvas nuevo
  let camAspect = 16 / 9;
  let canvasWidth = windowWidth;
  let canvasHeight = canvasWidth / camAspect;

  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = canvasHeight * camAspect;
  }

  resizeCanvas(canvasWidth, canvasHeight);

  posicionarControles();
}

function posicionarControles() {
  let btnW = width * 0.2;
  let btnH = height * 0.07;
  let sliderW = width * 0.4;

  btnRed.size(btnW, btnH);
  btnBlue.size(btnW, btnH);
  captureButton.size(btnW, btnH);

  let spacing = width * 0.02;
  let verticalOffset = height * 0.05;

  btnRed.position(width/2 - btnRed.width - spacing/2, verticalOffset);
  btnBlue.position(width/2 + spacing/2, verticalOffset);

  thresholdSlider.size(sliderW, 20);
  noiseSlider.size(sliderW, 20);

  thresholdSlider.position(width/2 - sliderW/2, height - height*0.15);
  noiseSlider.position(width/2 - sliderW/2, height - height*0.08);

  captureButton.position(width/2 - captureButton.width/2, height - height*0.25);
}

function tomarFoto() {
  saveCanvas('my_picture', 'png');
}

