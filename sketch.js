let cam;
let shaderEffect;
let gruposColores = [];
let grupoIndex = 0;
let thresholdSlider, noiseSlider;
let captureButton;
let btnRed, btnBlue;
let camReady = false; // Flag para esperar la cámara

function preload() {
  shaderEffect = loadShader('spray.vert', 'thresholdGroup.frag');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  noStroke();

  // Crear un botón para iniciar la cámara
  let startBtn = createButton("Start Camera");
  startBtn.position(width / 2 - 60, height / 2);
  startBtn.size(120, 50);
  startBtn.mousePressed(() => {
    cam = createCapture(VIDEO, () => {
      camReady = true;
    });
    cam.size(1280, 720);
    cam.hide();
    startBtn.remove(); // Sacar el botón después de iniciar cámara
  });

  gruposColores = [
    [[252/255, 43/255, 0/255], [243/255, 174/255, 250/255], [1.0, 1.0, 1.0]],
    [[11/255, 0/255, 224/255], [153/255, 183/255, 245/255], [1.0, 1.0, 1.0]]
  ];

  // Botones Red y Blue
  btnRed = createButton("Red");
  btnRed.size(120, 50);
  btnRed.mousePressed(() => grupoIndex = 0);

  btnBlue = createButton("Blue");
  btnBlue.size(120, 50);
  btnBlue.mousePressed(() => grupoIndex = 1);

  // Sliders
  thresholdSlider = createSlider(0.1, 0.9, 0.5, 0.01);
  thresholdSlider.style('width', '200px');

  noiseSlider = createSlider(0.5, 10, 2, 0.1);
  noiseSlider.style('width', '200px');

  // Botón Take Picture
  captureButton = createButton("Take Picture");
  captureButton.size(110, 45);
  captureButton.mousePressed(tomarFoto);

  posicionarControles();
}

function draw() {
  background(255);

  if (camReady) {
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
  } else {
    // Mensaje opcional mientras carga la cámara
    push();
    translate(-width/2, -height/2, 0);
    fill(0);
    textSize(20);
    textAlign(CENTER, CENTER);
    text("Click 'Start Camera' to begin", width/2, height/2);
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  posicionarControles();
}

function posicionarControles() {
  let spacing = 10;
  let verticalOffset = 60;
  btnRed.position(width/2 - btnRed.width - spacing/2, verticalOffset);
  btnBlue.position(width/2 + spacing/2, verticalOffset);

  thresholdSlider.position(width/2 - 100, height - 60);
  noiseSlider.position(width/2 - 100, height - 30);

  captureButton.position(width/2 - captureButton.width/2, height - 120);
}

function tomarFoto() {
  saveCanvas('my_picture', 'png');
}
