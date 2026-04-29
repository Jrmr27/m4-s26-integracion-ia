function calcularConsultasMensuales(ticketsMensuales, consultasPorTicket) {
  return ticketsMensuales * consultasPorTicket;
}

function calcularTokensEntrada(consultasMensuales, tokensEntradaPorConsulta) {
  return consultasMensuales * tokensEntradaPorConsulta;
}

function calcularTokensSalida(consultasMensuales, tokensSalidaPorConsulta) {
  return consultasMensuales * tokensSalidaPorConsulta;
}

function calcularAhorroBruto(ticketsMensuales, tiempoActual, tiempoEsperado, costeHora) {
  const tiempoAhorradoPorTicket = Math.max(tiempoActual - tiempoEsperado, 0);
  const minutosAhorrados = ticketsMensuales * tiempoAhorradoPorTicket;
  const horasAhorradas = minutosAhorrados / 60;
  const ahorroBruto = horasAhorradas * costeHora;
  return { tiempoAhorradoPorTicket, minutosAhorrados, horasAhorradas, ahorroBruto };
}

function formatoNumero(valor) {
  return new Intl.NumberFormat('es-ES').format(valor);
}

function calcular() {
  const tickets = Number(document.getElementById('tickets').value);
  const consultas = Number(document.getElementById('consultas').value);
  const tokensEntrada = Number(document.getElementById('tokensEntrada').value);
  const tokensSalida = Number(document.getElementById('tokensSalida').value);
  const tiempoActual = Number(document.getElementById('tiempoActual').value);
  const tiempoEsperado = Number(document.getElementById('tiempoEsperado').value);
  const costeHora = Number(document.getElementById('costeHora').value);

  const consultasMensuales = calcularConsultasMensuales(tickets, consultas);
  const entradaMensual = calcularTokensEntrada(consultasMensuales, tokensEntrada);
  const salidaMensual = calcularTokensSalida(consultasMensuales, tokensSalida);
  const ahorro = calcularAhorroBruto(tickets, tiempoActual, tiempoEsperado, costeHora);

  document.getElementById('rConsultas').textContent = formatoNumero(consultasMensuales);
  document.getElementById('rEntrada').textContent = formatoNumero(entradaMensual);
  document.getElementById('rSalida').textContent = formatoNumero(salidaMensual);
  document.getElementById('rTiempoTicket').textContent = `${formatoNumero(ahorro.tiempoAhorradoPorTicket)} min`;
  document.getElementById('rHoras').textContent = `${formatoNumero(ahorro.horasAhorradas)} h`;
  document.getElementById('rAhorro').textContent = `${formatoNumero(ahorro.ahorroBruto)} €`;
}

document.getElementById('calcularBtn').addEventListener('click', calcular);
window.addEventListener('DOMContentLoaded', calcular);
