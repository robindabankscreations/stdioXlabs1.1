let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;

document.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animate() {
  currentX += (targetX - currentX) * 0.07;
  currentY += (targetY - currentY) * 0.07;

  document.documentElement.style.setProperty("--x", `${currentX}px`);
  document.documentElement.style.setProperty("--y", `${currentY}px`);

  requestAnimationFrame(animate);
}

animate();
