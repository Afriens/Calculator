const display = document.querySelector(".display");

let isDown = false;
let startX;
let scrollLeft;

display.addEventListener("mousedown", (e) => {
  isDown = true;
  display.classList.add("active");
  startX = e.pageX - display.offsetLeft;
  scrollLeft = display.scrollLeft;
});

display.addEventListener("mouseleave", () => {
  isDown = false;
});

display.addEventListener("mouseup", () => {
  isDown = false;
});

display.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - display.offsetLeft;
  const walk = (x - startX) * 2; // velocidad del drag
  display.scrollLeft = scrollLeft - walk;
});
