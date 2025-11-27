
//        -----Seleccion de elementos HTML-----
//Seleccionar los dos primeros input (los del primer numero)
const input11 = document.getElementById("numero1-1");
const input12 = document.getElementById("numero1-2");

//Seleccionar los dos siguientes input (los del segundo numero)
const input21 = document.getElementById("numero2-1");
const input22 = document.getElementById("numero2-2");

//Seleccionar los botones de las operaciones
const buttonSuma = document.getElementById("sumar");
const buttonResta = document.getElementById("restar");
const buttonMultiplicacion = document.getElementById("multiplicar");
const buttonDivision = document.getElementById("dividir");


//Funcion para convertir numeros polares a rectangulares
function polarARectangular(r, grados) {
  let rad = math.unit(grados, "deg").toNumber("rad");
  return math.complex({
    r: r,
    phi: rad,
  });
}

//Funciones de las operaciones
//Funcion suma (recive dos numeros complejos en forma rectangular)
let suma = (a, b) => {
  let resRectangular = math.add(a, b);
  let resPolar =
    math.abs(resRectangular).toFixed(4) +
    "∠ " +
    math.unit(math.arg(resRectangular), "rad").toNumber("deg").toFixed(4) +
    "°";

  let textImaginario = resRectangular.im > 0 ? "+ j" : " -j";
  textImaginario +=
    resRectangular.im > 0
      ? resRectangular.im.toFixed(4)
      : resRectangular.im.toFixed(4) * -1;

  //Imprimir los resultados en forma rectangular y polar
      document.getElementById("res-rectangular").textContent =
    resRectangular.re.toFixed(4) + textImaginario;

  document.getElementById("res-polar").textContent = resPolar;
  dibujarGrafica(resRectangular.re.toFixed(2), resRectangular.im.toFixed(2));
};
let resta = (a, b) => {
  let resRectangular = math.subtract(a, b);
  let resPolar =
    math.abs(resRectangular).toFixed(4) +
    "∠ " +
    math.unit(math.arg(resRectangular), "rad").toNumber("deg").toFixed(4) +
    "°";

  let textImaginario = resRectangular.im > 0 ? "+ j" : " -j";
  textImaginario +=
    resRectangular.im > 0
      ? resRectangular.im.toFixed(4)
      : resRectangular.im.toFixed(4) * -1;
  document.getElementById("res-rectangular").textContent =
    resRectangular.re.toFixed(4) + textImaginario;

  document.getElementById("res-polar").textContent = resPolar;
  dibujarGrafica(resRectangular.re.toFixed(2), resRectangular.im.toFixed(2));
};
let multiplicacion = (a, b) => {
  let resRectangular = math.multiply(a, b);
  let resPolar =
    math.abs(resRectangular).toFixed(4) +
    "∠ " +
    math.unit(math.arg(resRectangular), "rad").toNumber("deg").toFixed(4) +
    "°";

  let textImaginario = resRectangular.im > 0 ? "+ j" : " -j";
  textImaginario +=
    resRectangular.im > 0
      ? resRectangular.im.toFixed(4)
      : resRectangular.im.toFixed(4) * -1;
  document.getElementById("res-rectangular").textContent =
    resRectangular.re.toFixed(4) + textImaginario;

  document.getElementById("res-polar").textContent = resPolar;
  dibujarGrafica(resRectangular.re.toFixed(2), resRectangular.im.toFixed(2));
};
let division = (a, b) => {
  //Validar que no se divida entre 0
  if (b == 0) {
    // Mostrar alerta de error
    Swal.fire({
      icon: "error",
      title: "Operacion Invalida",
      text: "No se puede dividir entre 0!",
    });
    return;
  }
  let resRectangular = math.divide(a, b);
  let resPolar =
    math.abs(resRectangular).toFixed(4) +
    " ∠" +
    math.unit(math.arg(resRectangular), "rad").toNumber("deg").toFixed(4) +
    "°";

  let textImaginario = resRectangular.im > 0 ? "+ j" : " -j";
  textImaginario +=
    resRectangular.im > 0
      ? resRectangular.im.toFixed(4)
      : resRectangular.im.toFixed(4) * -1;
  document.getElementById("res-rectangular").textContent =
    resRectangular.re.toFixed(4) + textImaginario;

  document.getElementById("res-polar").textContent = resPolar;
  dibujarGrafica(resRectangular.re.toFixed(2), resRectangular.im.toFixed(2));
};

let validar = (operacion) => {

  if(input11.value == "" ||
  input12.value == ""||
  input21.value == ""||
  input22.value == ""){
    Swal.fire({
      icon: "error",
      title: "Campos invalidos",
      text: "Debes llenar todos todos los campos",
    });
    return
  }

  let representacion = document.querySelector(
    `input[name="tipo-representacion"]:checked`
  ).value;

  let a, b;

  if (representacion == "rectangular") {
    let a1 = input11.value;
    let a2 = input12.value;
    let b1 = input21.value;
    let b2 = input22.value;

    a = math.complex(a1, a2);
    b = math.complex(b1, b2);
  }
  if (representacion == "polar") {
    let a1 = input11.value;
    let a2 = input12.value;
    let b1 = input21.value;
    let b2 = input22.value;

    a = polarARectangular(a1, a2);
    b = polarARectangular(b1, b2);

    
  }

  operacion(a, b);
};

//Agregar evento a los radio buttons para cambiar la representacion
const radios = document.querySelectorAll('input[name="tipo-representacion"]');

radios.forEach((radio) => {
  radio.addEventListener("change", () => {
    let valor = document.querySelector(
      'input[name="tipo-representacion"]:checked'
    ).value;
    const jImaginarios = document.querySelectorAll(".j-imaginario");
    const signoGrados = document.querySelectorAll(".signo-grados");
    if (valor == "rectangular") {


      jImaginarios.forEach((element) => {
        element.style.display = "block";
      });
      signoGrados.forEach((element) => {
        element.style.display = "none";
      });
      input11.placeholder = "Parte real";
      input21.placeholder = "Parte real";
      input12.placeholder = "Parte imaginaria";
      input22.placeholder = "Parte imaginaria";
      
      input12.classList.remove ("numeroPolar");
      input22.classList.remove ("numeroPolar");
    }
    if (valor == "polar") {
      jImaginarios.forEach((element) => {
        element.style.display = "none";
      });
      signoGrados.forEach((element) => {
        element.style.display = "block";
      });
      input11.placeholder = "Magnitud";
      input21.placeholder = "Magnitud";
      input12.placeholder = "Ángulo";
      input22.placeholder = "Ángulo";
      input12.className = "numeroPolar";
      input22.className = "numeroPolar";
    }
  });
});


//Agregar eventos a los botones de las operaciones
buttonSuma.addEventListener("click", () => validar(suma));
buttonResta.addEventListener("click", () => validar(resta));
buttonMultiplicacion.addEventListener("click", () => validar(multiplicacion));
buttonDivision.addEventListener("click", () => validar(division));

let grafica;

// Funcion para dibujar la grafica
let dibujarGrafica = (x1, y1) => {
  // Crear el contenedor de la grafica si no existe
  if(!document.querySelector(".main-right")){
    
    let divMain = document.createElement("div");
    let canvasMain = document.createElement("canvas");

    divMain.className = "main-right";
    canvasMain.id = "plano";

    divMain.appendChild(canvasMain)

      document.getElementById("main").appendChild(divMain);
  };
  console.log(x1, y1);
  const ctx = document.getElementById("plano");

  // Destruir la grafica anterior si existe
  if (grafica) {
    grafica.destroy();
  }
  // Calcula los límites simétricos
  const maxValor = Math.max(Math.abs(x1), Math.abs(y1)) + 1;

  // Calcula la separación entre marcas
  const step = maxValor / 8;

  grafica = new Chart(ctx, {
    type: "scatter",
    data: {
      datasets: [
        {
          label: "Puntos en el plano",
          data: [
            { x: 0, y: 0 },
            { x: x1, y: y1 },
          ],
          borderWidth: 2,
          showLine: true,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        x: {
          type: "linear",
          min: -maxValor,
          max: maxValor,

          ticks: {
            stepSize: step,
            precision: 2, // decimales visibles
          },

          grid: {
            color: (ctx) =>
              ctx.tick.value === 0 ? "black" : "rgba(0,0,0,0.2)",
            lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
          },
          title: {
            display: true,
            text: "Eje Real",
          },
        },
        y: {
          type: "linear",
          min: -maxValor,
          max: maxValor,

          ticks: {
            stepSize: step,
            precision: 2,
          },

          grid: {
            color: (ctx) =>
              ctx.tick.value === 0 ? "black" : "rgba(0,0,0,0.2)",
            lineWidth: (ctx) => (ctx.tick.value === 0 ? 2 : 1),
          },
          title: {
            display: true,
            text: "Eje Imaginario ( j ) ",
          },
        },
      },
    },
  });
};


