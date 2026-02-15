const campos = document.querySelector("#campos");
const campoNuevo = document.querySelector("#campoNuevo");
const calcular = document.querySelector("#calcular");

campoNuevo.addEventListener('click', () => {
  const campoAdd = document.createElement('input');
  campoAdd.type = "text";
  campoAdd.classList.add("campo", "camposNotas");
  campoAdd.placeholder = "0.0";
  campos.appendChild(campoAdd);

  const porceAdd = document.createElement('input');
  porceAdd.type = "text";
  porceAdd.classList.add("campo", "camposPorce");
  porceAdd.placeholder = "%";
  campos.appendChild(porceAdd);

  const xAdd = document.createElement("i");
  xAdd.classList.add("fas", "fa-times-circle");
  xAdd.addEventListener('click', () => {
    campoAdd.remove();
    porceAdd.remove();
    xAdd.remove();
  });
  campos.appendChild(xAdd);
});

calcular.addEventListener('click', () => {
  let suma = 0;
  let sumaPorcentajes = 0;
  const camposNotas = document.querySelectorAll('.camposNotas');
  const camposPorce = document.querySelectorAll('.camposPorce');

  const len = Math.min(camposNotas.length, camposPorce.length);

  for (let i = 0; i < len; i++) {
    let valorNota = parseFloat((camposNotas[i].value || "0").replace(",", ".")) || 0;
    let valorPorce = parseFloat((camposPorce[i].value || "0").replace(",", ".")) || 0;

    // suma += valorNota * (valorPorce / 100);
    suma += valorNota * valorPorce;
    sumaPorcentajes += valorPorce;
  }

  const promedio = sumaPorcentajes > 0 ? (suma / sumaPorcentajes) : 0;

  alert("Nota Final: "+promedio.toFixed(1));
  // alert(suma)
});

campoNuevo.click();
