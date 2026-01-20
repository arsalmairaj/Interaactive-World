const sky = document.getElementById("sky");
const sun = document.getElementById("sun");
const moon = document.getElementById("moon");
const lightOverlay = document.getElementById("lightOverlay");
const controlBtns = document.querySelectorAll(".control-btn");
const starsContainer = document.getElementById("starsContainer");
const rainContainer = document.getElementById("rainContainer");
const snowContainer = document.getElementById("snowContainer");
let currentMode = "day";
let animationProgress = 0;
let animationFrame;


const sunRight = 80; 
const moonLeft = 25; 
const startBottom = 5;
const endBottom = 55; 

const dayColor = [56,189,248];
const nightColor = [15,23,42];

function setDay() {
  cancelAnimationFrame(animationFrame);
  currentMode = "day";
  sun.style.display = "block";
  moon.style.display = "none";
  sun.style.bottom = `${endBottom}%`;
  sun.style.left = `${sunRight}%`;
  sun.style.zIndex = 15;

  sky.style.background = `rgb(${dayColor[0]},${dayColor[1]},${dayColor[2]})`;
  lightOverlay.style.opacity = 0.15;

  starsContainer.style.display = "none";
  rainContainer.style.display = "none";
  snowContainer.style.display = "none";
}

function animateSunrise() {
  if(currentMode !== "sunrise") return;
  animationProgress += 0.02;
  if(animationProgress > 1) animationProgress = 1;

  const sunBottom = startBottom + (endBottom - startBottom) * animationProgress;
  sun.style.bottom = `${sunBottom}%`;

  const sunLeftPos = sunRight - 10 * Math.sin(animationProgress * Math.PI);
  sun.style.left = `${sunLeftPos}%`;

  sun.style.display = "block";
  sun.style.zIndex = 15; 
  moon.style.display = "none";

  sky.style.background = `rgb(${dayColor[0]},${dayColor[1]},${dayColor[2]})`;

  lightOverlay.style.opacity = 0.1 + 0.2 * animationProgress;


  sun.style.boxShadow = `0 0 ${120 + 30*Math.sin(animationProgress*Math.PI)}px ${40 + 10*Math.sin(animationProgress*Math.PI)}px rgba(253,224,71,0.6)`;

  if(animationProgress < 1) {
    animationFrame = requestAnimationFrame(animateSunrise);
  }
}
function animateNight() {
  if(currentMode !== "night") return;

  animationProgress += 0.02;
  if(animationProgress > 1) animationProgress = 1;

  sun.style.display = "none";
  moon.style.display = "block";

  const moonBottom = startBottom + (endBottom - startBottom) * animationProgress;
  moon.style.bottom = `${moonBottom}%`;
  moon.style.left = `${moonLeft}%`;
  moon.style.zIndex = 5;
  const t = animationProgress;
  const r = dayColor[0] + t*(nightColor[0]-dayColor[0]);
  const g = dayColor[1] + t*(nightColor[1]-dayColor[1]);
  const b = dayColor[2] + t*(nightColor[2]-dayColor[2]);
  sky.style.background = `rgb(${r},${g},${b})`;

  lightOverlay.style.opacity = 0.1 * (1 - animationProgress);

  starsContainer.style.display = "block";

  if(animationProgress < 1) {
    animationFrame = requestAnimationFrame(animateNight);
  }
}
function createStars(num=120){
  starsContainer.innerHTML="";
  for(let i=0;i<num;i++){
    const star = document.createElement("div");
    star.classList.add("star");
    const size = Math.random()*2+1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random()*100}%`;
    star.style.left = `${Math.random()*100}%`;
    star.style.animationDuration = `${Math.random()*2+1}s`;
    starsContainer.appendChild(star);
  }
}
createStars();
function createRain(num=150){
  rainContainer.innerHTML="";
  for(let i=0;i<num;i++){
    const drop = document.createElement("div");
    drop.classList.add("rainDrop");
    drop.style.left = `${Math.random()*100}%`;
    drop.style.animationDuration = `${Math.random()*1+0.5}s`;
    drop.style.animationDelay = `${Math.random()*2}s`;
    rainContainer.appendChild(drop);
  }
}
function createSnow(num=100){
  snowContainer.innerHTML="";
  for(let i=0;i<num;i++){
    const flake = document.createElement("div");
    flake.classList.add("snowflake");
    flake.style.left = `${Math.random()*100}%`;
    flake.style.animationDuration = `${Math.random()*5+3}s`;
    flake.style.animationDelay = `${Math.random()*5}s`;
    snowContainer.appendChild(flake);
  }
}
controlBtns.forEach(btn=>{
  btn.addEventListener("click",()=>{
    const icon = btn.textContent;

    starsContainer.style.display = "none";
    rainContainer.style.display = "none";
    snowContainer.style.display = "none";
    animationProgress = 0;
    if(icon==="🌅"){
      currentMode = "sunrise";
      animateSunrise();
    } else if(icon==="🌙"){
      currentMode = "night";
      animateNight();
    } else if(icon==="🌧️"){
      currentMode = "rain";
      createRain(150);
      rainContainer.style.display = "block";
    } else if(icon==="❄️"){
      currentMode = "snow";
      createSnow(120);
      snowContainer.style.display = "block";
    }
  });
});

setDay();
