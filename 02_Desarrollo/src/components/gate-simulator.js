const byId=el;
const gates = [...document.querySelectorAll("[data-gate]")];
function showGate(active) {
  gates.forEach(button => {
    const selected = button.dataset.gate === active;
    button.setAttribute("aria-pressed", selected);
    byId(button.getAttribute("aria-controls")).hidden = !selected;
  });
}
gates.forEach(button => button.addEventListener("click", () => showGate(button.dataset.gate)));
showGate("0");
byId("gate-picker").hidden = false;


const examples = {
  match: ["1 coincidencia", "1 coincidencia", "PASS · Solo en la prueba simulada", "El responsable revisa la evidencia antes de decidir el estado del gate."],
  fail: ["1 coincidencia", "0 coincidencias", "FAIL · Diferencia de paridad", "Registra lo esperado y lo observado. Revisa los filtros y vuelve a ejecutar el caso antes de avanzar."],
  blocked: ["NOT_RUN", "NOT_RUN", "BLOCKED · Falta autorización del ambiente", "Escala al responsable del ambiente y continúa únicamente con trabajo independiente de solo lectura autorizado."]
};
const demoButtons = [...document.querySelectorAll("[data-demo]")];
demoButtons.forEach(button => button.addEventListener("click", () => {
  demoButtons.forEach(item => item.setAttribute("aria-pressed", item === button));
  ["java-out", "python-out", "sim-outcome", "sim-next"].forEach((id, index) => {
    byId(id).textContent = examples[button.dataset.demo][index];
  });
}));
byId("sim-buttons").hidden = false;

let previouslyClosed = [];
window.addEventListener("beforeprint", () => {
  previouslyClosed = [...document.querySelectorAll("details:not([open])")];
  previouslyClosed.forEach(item => item.open = true);
});
window.addEventListener("afterprint", () => {
  previouslyClosed.forEach(item => item.open = false);
  previouslyClosed = [];
});
