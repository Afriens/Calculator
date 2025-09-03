const sum = (a, b) => result = a + b;
const subtract = (a, b) => result = a - b;
const multiplication = (a, b) => result = a * b;
const division = (a, b) => result = a / b;

const action = document.querySelector(".action");

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.textContent;
      let expr = action.textContent; 
  
      if (button.classList.contains("acButton")) {
        expr = "";
  
      } else if (button.classList.contains("clearButton")) {
        expr = expr.slice(0, -1) || "";
  
      } else if (button.classList.contains("equalButton")) {
        let oper = "";
  
        if (expr.includes("+")) {
          oper = "+";
        } else if (expr.includes("-")) {
          oper = "-";
        } else if (expr.includes("×")) {
          oper = "×";
        } else if (expr.includes("÷")) {
          oper = "÷";
        } else {
          oper = "ERROR";
        }
  
        let parts = expr.split(oper);
        let num1 = parseFloat(parts[0]);
        let num2 = parseFloat(parts[1]);
  
        let result = 0;
  
        if (oper === "÷" && num2 === 0) {
          expr = "Error";
        } else if (oper === "+") {
          result = sum(num1, num2);
          expr = result;
        } else if (oper === "-") {
          result = subtract(num1, num2);
          expr = result;
        } else if (oper === "×") {
          result = multiplication(num1, num2);
          expr = result;
        } else if (oper === "÷") {
          result = division(num1, num2);
          expr = result;
        }
  
      } else if (/[+\-×÷]/.test(expr.slice(-1)) && /[+\-×÷]/.test(value)) {
        expr = expr.slice(0, -1) + value;
  
      } else {
        expr += value;
      }
  
      action.textContent = expr;
      action.parentElement.scrollLeft = action.parentElement.scrollWidth;
    });
  });
  


// Display drag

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
  const walk = (x - startX) * 2; // speed
  display.scrollLeft = scrollLeft - walk;
});
