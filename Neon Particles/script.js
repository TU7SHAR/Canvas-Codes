const canvas = document.getElementById("mycanvas");
const ctx = canvas.getContext("2d");
ctx.fillStyle = "red";
ctx.fillRect(20, 20, 150, 100);
ctx.clearRect(10, 10, 120, 60);

ctx.beginPath();
ctx.lineTo(20, 20);
ctx.lineTo(22, 100);
ctx.stroke();

function animate() {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.height);

  requestAnimationFrame(animate);
}
animate();
