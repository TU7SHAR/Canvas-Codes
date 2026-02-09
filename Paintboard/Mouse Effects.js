// mouse effects are derived from this file like mouse follower,

const canvas = document.getElementById("mycanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", function () {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// for rectangle use this inside resize eventlistener too
// ctx.fillStyle = "powderblue";
// ctx.fillRect(10, 20, 100, 50);

const mouse = {
  x: undefined,
  y: undefined,
};

const drawCircle = (strokeColor, flag) => {
  (flag == true
    ? (ctx.strokeStyle = "powderblue")
    : (ctx.fillStyle = strokeColor || "yellow"),
    true);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(mouse.x || 100, mouse.y || 100, Math.random() * 100, 0, Math.PI * 2);
  if (flag == true) ctx.stroke();
  if (flag == false) ctx.fill();
};
drawCircle();

canvas.addEventListener("click", function (event) {
  mouse.x = event.x;
  mouse.y = event.y;
  drawCircle("white", false);
});

canvas.addEventListener("mousemove", function (event) {
  mouse.x = event.x;
  mouse.y = event.y;
  drawCircle();
});

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawCircle("purple", false);
  requestAnimationFrame(animate);
}
animate();
