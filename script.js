function comeco() {
  const inicio = Date.now();

  const evento = new Date("may 31, 2026 10:00:00").getTime();

  const resultado = evento - inicio;

  const segundos = Math.floor(resultado / 1000);
  const minutos = Math.floor(segundos / 60);
  const horas = Math.floor(minutos / 60);
  const dias = Math.floor(horas / 24);

  const days = document.getElementById("days");
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");

  days.innerHTML = dias;
  hours.innerHTML = horas;
  minutes.innerHTML = minutos - horas * 60;
  seconds.innerHTML = segundos - minutos * 60;
}

const intervalo = setInterval(comeco, 1000);

console.log(intervalo);
