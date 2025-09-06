//Funciones Iniciales de mi version antigua.
const sum = (a, b) => result = a + b;
const subtract = (a, b) => result = a - b;
const multiplication = (a, b) => result = a * b;
const division = (a, b) => result = a / b;

//Tokenize / Conocimiento de la Web (Repasar luego)
const tokenize = (expr) => {
  let tokens = [];
  let currentNumber = "";
  let prevChar = null;

  for (let i = 0; i < expr.length; i++) {
    let char = expr[i];

    if (/[0-9.]/.test(char)) {
      currentNumber += char;
    } else if (char === "-" && (i === 0 || /[+\-*/]/.test(prevChar))) {
      // Caso: número negativo
      currentNumber = "-";
    } else {
      if (currentNumber !== "") {
        tokens.push(currentNumber);
        currentNumber = "";
      }
      tokens.push(char);
    }

    prevChar = char;
  }

  if (currentNumber !== "") {
    tokens.push(currentNumber);
  }

  return tokens;
};

// Funcion de Prioridad que usare luego
const precedence = (op) => {
  if (op === "+" || op === "-") return 1;
  if (op === "*" || op === "/") return 2;
  return 0;
};

const action = document.querySelector(".action");
const buttons = document.querySelectorAll(".btn");

let justEvaluated = false; // Para controlar comportamiento de "="

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const internalValue = button.dataset.op; // Valor real 
    const displayValue = button.textContent; // Lo que se muestra 
    let expr = action.textContent;

    // [AC] 
    if (button.classList.contains("acButton")) {
      expr = "0";
      justEvaluated = false;

    // [C]
    } else if (button.classList.contains("clearButton")) {
      expr = expr.slice(0, -1) || "0";
      justEvaluated = false;

    // [=]
    } else if (button.classList.contains("equalButton")) {
      // Convertir × y ÷ 
      let exprInternal = expr.replace(/×/g, "*").replace(/÷/g, "/");

      // Si termina en operador → no evaluamos / Error mas comun que tuve
      if (/[*+\-\/]$/.test(exprInternal)) return;

      let tokens = tokenize(exprInternal);
      let output = [];
      let stack = [];

      for (let token of tokens) {
        if (!isNaN(token)) {
          output.push(token);
        } else {
          while (
            stack.length > 0 &&
            precedence(stack[stack.length - 1]) >= precedence(token)
          ) {
            output.push(stack.pop());
          }
          stack.push(token);
        }
      }
      while (stack.length > 0) {
        output.push(stack.pop());
      }

      // Parte Importante RPM / Conocimiento de la Web (Repasar luego)

      let evalStack = [];
      for (let token of output) {
        if (!isNaN(token)) {
          evalStack.push(parseFloat(token));
        } else {
          let b = evalStack.pop();
          let a = evalStack.pop();
          let res;
          switch (token) {
            case "+": res = a + b; break;
            case "-": res = a - b; break;
            case "*": res = a * b; break;
            case "/":
              if (b === 0) {
                action.textContent = "BLACK HOLE";
                return;
              }
              res = a / b;
              break;
          }
          evalStack.push(res);
        }
      }

      if (evalStack.length === 1) {
        action.textContent = evalStack[0];
        justEvaluated = true;
      }
      return;

    // [.]
    } else if (displayValue === ".") {
      let lastChar = expr.slice(-1);
      if (!expr || /[+\-×÷]/.test(lastChar)) return;

      let tokens = expr.split(/[+\-×÷]/);
      let lastNum = tokens[tokens.length - 1];
      if (!lastNum.includes(".")) {
        expr += ".";
      }

    // Problema del Doble Operador - Segundo Error mas comun que tuve
    } else if (/[+\-×÷]/.test(expr.slice(-1)) && /[+\-×÷]/.test(displayValue)) {
      // evitar reemplazar "-" inicial válido
      if (!(expr === "-" && displayValue !== "-")) {
        expr = expr.slice(0, -1) + displayValue;
      }

    // Evitar iniciar con operadores inválidos / Excepto -
    } else if (expr === "0" && /[+×÷]/.test(displayValue)) {
      return;

    // Iniciar con número negativo
    } else if (expr === "0" && displayValue === "-") {
      expr = "-";

    // Comportamiento de "=" 
    } else {
      if (justEvaluated) {
        if (/[0-9]/.test(displayValue)) {
          expr = displayValue; // Nuevo número reemplaza resultado
        } else {
          expr += displayValue; // Operador se agrega al resultado
        }
        justEvaluated = false;
      } else {
        // Si display estaba en "0", lo reemplazara a menos que sea un operador válido
        if (expr === "0" && /[0-9]/.test(displayValue)) {
          expr = displayValue;
        } else {
          expr += displayValue;
        }
      }
    }

    action.textContent = expr;
    action.parentElement.scrollLeft = action.parentElement.scrollWidth;
  });
});


//Display Drag en Caso de Calculos Grandes

const displayEl = document.querySelector(".display");

if (!displayEl) {
  console.error("No se encontró .display en el DOM");
} else {
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let activePointerId = null;

  displayEl.addEventListener("pointerdown", (e) => {
    // Solo botón principal / evitar clicks con otras herramientas
    if (e.button && e.button !== 0) return;

    displayEl.setPointerCapture(e.pointerId);
    activePointerId = e.pointerId;
    isDown = true;
    displayEl.classList.add("active");

    // Use clientX + getBoundingClientRect para cálculos robustos / Conocimiento de la Web (Repasar)
    startX = e.clientX - displayEl.getBoundingClientRect().left;
    scrollLeft = displayEl.scrollLeft;

    // Evitar selección / scroll por defecto 
    e.preventDefault();
  });

  displayEl.addEventListener("pointermove", (e) => {
    if (!isDown || e.pointerId !== activePointerId) return;
    e.preventDefault();

    const x = e.clientX - displayEl.getBoundingClientRect().left;
    const walk = (x - startX) * 1.5; // Ajusta Velocidad / Conocimiento de la Web (Repasar)
    displayEl.scrollLeft = scrollLeft - walk;
  });

  const stopDrag = (e) => {
    if (activePointerId !== null && e && e.pointerId && e.pointerId !== activePointerId) return;
    isDown = false;
    activePointerId = null;
    displayEl.classList.remove("active");
    try { displayEl.releasePointerCapture(e.pointerId); } catch (err) {}
  };

  displayEl.addEventListener("pointerup", stopDrag);
  displayEl.addEventListener("pointercancel", stopDrag);
  displayEl.addEventListener("pointerleave", stopDrag); // Opcional
}
