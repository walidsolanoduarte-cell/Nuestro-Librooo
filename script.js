function sorpresa(){

alert("Yo también te amo mucho ❤️");

}

const inicio = new Date("2025-02-16");

function actualizar(){

const ahora = new Date();

const diferencia = ahora - inicio;

const dias = Math.floor(diferencia / (1000*60*60*24));

const horas = Math.floor((diferencia / (1000*60*60)) % 24);

const minutos = Math.floor((diferencia / (1000*60)) % 60);

const segundos = Math.floor((diferencia / 1000) % 60);

document.getElementById("tiempo").innerHTML =
dias + " días " +
horas + " horas " +
minutos + " minutos " +
segundos + " segundos";

}

setInterval(actualizar,1000);