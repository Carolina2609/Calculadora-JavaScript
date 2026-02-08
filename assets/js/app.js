let historial = [];
let acumulado = null;

function calcular() {
  let num1;
  let num2 = Number(document.getElementById("num2").value);
  let tipo = document.getElementById("tipo").value;

  if (acumulado === null) {
    num1 = Number(document.getElementById("num1").value);
  } else {
    num1 = acumulado;
  }

  if (isNaN(num1) || isNaN(num2)) {
    alert("Ingrese números válidos");
    return;
  }

  let resultado;

  switch (tipo) {
    case "suma":
      resultado = num1 + num2;
      break;
    case "resta":
      resultado = num1 - num2;
      break;
    case "multiplicar":
      resultado = num1 * num2;
      break;
    case "dividir":
      if (num2 === 0) {
        alert("No se puede dividir por cero");
        return;
      }
      resultado = num1 / num2;
      break;
  }

  document.getElementById("resultado").textContent = resultado;

  historial.push(`${num1} ${simbolo(tipo)} ${num2} = ${resultado}`);
  mostrarHistorial();

  acumulado = resultado;
  document.getElementById("num1").value = acumulado;
  document.getElementById("num2").value = "";
}

function simbolo(tipo) {
  if (tipo === "suma") return "+";
  if (tipo === "resta") return "-";
  if (tipo === "multiplicar") return "×";
  if (tipo === "dividir") return "÷";
}

function mostrarHistorial() {
  let lista = document.getElementById("historial");
  lista.innerHTML = "";

  historial.forEach(op => {
    let li = document.createElement("li");
    li.textContent = op;
    lista.appendChild(li);
  });
}

function limpiarTodo() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("resultado").textContent = "0";
  historial = [];
  acumulado = null;
  mostrarHistorial();
}
