
//lo que es constante es el boton como elemento, no el texto en éi//
//para no estar infinitamentee con todas las id de cada boton, se agruparon en constantes, aunq es igual un culo llamar los eventos click
const boton = document.getElementById('a_jugar_btn');
const boton1 = document.querySelectorAll('#j1_papel_btn, #j1_piedra_btn, #j1_tijeras_btn');
const boton2 = document.querySelectorAll('#j2_papel_btn, #j2_piedra_btn, #j2_tijeras_btn');

//se agruparon para poder activar y desactivar los botones por grupo, asi se obliga el flujo del juego
const descartivarbtn = (botones) => botones.forEach(btn => btn.disabled = true);
const activarbtn = (botones) => botones.forEach(btn => btn.disabled = false);

descartivarbtn(boton1);
descartivarbtn(boton2);

const bloqueJ1 = document.getElementById('bloque_j1');
const bloqueJ2 = document.getElementById('bloque_j2')

//secuencia de los botones, mi gran orgullo
boton.addEventListener('click', function(){
    if (boton.innerText === "¡A JUGAR!") {
        activarbtn(boton1);
        bloqueJ1.classList.toggle('border');
        bloqueJ1.classList.toggle('border-success');
        bloqueJ1.classList.toggle('rounded');
    }
});

boton1.forEach(item => {
    item.addEventListener('click', function(){
        seleccionj1 = item.innerText.toLowerCase();
        boton.innerText = 'Jugador 2';
        setTimeout(() => {
            descartivarbtn(boton1);
            bloqueJ1.classList.toggle('border');
            bloqueJ1.classList.toggle('border-success');
            bloqueJ1.classList.toggle('rounded');
            activarbtn(boton2);
            bloqueJ2.classList.toggle('border');
            bloqueJ2.classList.toggle('border-danger');
            bloqueJ2.classList.toggle('rounded');
        }, 500);
    });
});

boton2.forEach(item => {
    item.addEventListener('click', function(){
    seleccionj2 = item.innerText.toLowerCase();
        setTimeout(() => {
            boton.disabled = true;
            descartivarbtn(boton2);
            bloqueJ2.classList.toggle('border');
            bloqueJ2.classList.toggle('border-danger');
            bloqueJ2.classList.toggle('rounded');
            calcular_resultado();
            boton.innerText = 'Jugador 1';
            activarbtn(boton1);
            bloqueJ1.classList.toggle('border');
            bloqueJ1.classList.toggle('border-success');
            bloqueJ1.classList.toggle('rounded');
        }, 500);
    });
});

//boton receteo de las variables
document.getElementById('reiniciar').addEventListener('click', function reiniciar() {
    seleccionj1 = null;
    seleccionj2 = null;
    contador_rondas = 0;
    puntosj1 = 0;
    puntosj2 = 0;
    puntos_empate = 0;
    tbody.innerHTML = "";
    if (totalj1_tabla) totalj1_tabla.innerText = "";
    if (totalj2_tabla) totalj2_tabla.innerText = "";
    if (totalempate_tabla) totalempate_tabla.innerText = "";
    boton.innerText = "¡A JUGAR!";
    descartivarbtn(boton1);
    descartivarbtn(boton2);
    boton.disabled = false;
    bloqueJ1.classList.toggle('border');
    bloqueJ1.classList.toggle('border-success');
    bloqueJ1.classList.toggle('rounded');
});

//asignacion de lugares donde tienen q salir los r4esultados de las variables, la constante es el lugar... seguro tiene un nombre...
const tbody = document.getElementById('rondas_tabla');
const totalj1_tabla = document.getElementById('total_j1');
const totalj2_tabla = document.getElementById('total_j2');
const totalempate_tabla = document.getElementById('total_empate')
// variables
let seleccionj1 = null;
let seleccionj2 = null;
let contador_rondas = 0;
let puntosj1 = 0;
let puntosj2 = 0;
let puntos_empate = 0;

/*
document.getElementById('j1_piedra_btn').addEventListener('click', () => { seleccionj1 = 'piedra'});
document.getElementById('j1_papel_btn').addEventListener('click', () => { seleccionj1 = 'papel'});
document.getElementById('j1_tijeras_btn').addEventListener('click', () => { seleccionj1 = 'tijeras'});

document.getElementById('j2_piedra_btn').addEventListener('click', () => { seleccionj1 = 'piedra'});
document.getElementById('j2_papel_btn').addEventListener('click', () => { seleccionj1 = 'papel'});
document.getElementById('j2_tijeras_btn').addEventListener('click', () => { seleccionj1 = 'tijeras'});
*/

function calcular_resultado() {
//puse estas variables adentro de la funcion para que se reiniciaran y asi cada ronda tiene solo 0 o 1, y no el acumulado, que seria los puntos, lo tuve que separar en dos variables.
    let jugadaj1 = 0;
    let jugadaj2 = 0;
    let jugadaempate = 0;
//cuenta  la ronda, determina el ganador y suma los puntos de cada jugador o empate
    contador_rondas++;
        if (seleccionj1 === seleccionj2) {
            puntos_empate++;
            jugadaempate++;
        } else if (
            (seleccionj1 === 'papel' && seleccionj2 === 'piedra') ||
            (seleccionj1 === 'piedra' && seleccionj2 === 'tijeras')||
            (seleccionj1 === 'tijeras' && seleccionj2 === 'papel')
        ){
            puntosj1++;
            jugadaj1++;
        } else {
            puntosj2++;
            jugadaj2++;
        }
//agrega una fila con el resultado a la tabla de resultados
        const nuevafila = document.createElement('tr');
            nuevafila.innerHTML = `
            <td>${contador_rondas}</td>
            <td>${jugadaj1}</td>
            <td>${jugadaj2}</td>
            <td>${jugadaempate}</td>`;
        tbody.append(nuevafila);
//manda a asignar el total y en n de ronda, reinicia las selecciones
        total();
        boton.innerText = 'Ronda ' + (contador_rondas + 1);
        seleccionj1 = null;
        seleccionj2 = null;

        //resetear_jugadas ();
};

//asigna los puntos a las casillas de total de la tabla
function total() {
    if (totalj1_tabla) totalj1_tabla.innerText = puntosj1;
    if (totalj2_tabla) totalj2_tabla.innerText = puntosj2;
    if (totalempate_tabla) totalempate_tabla.innerText = puntos_empate;
};
/*
function resetear_jugadas() {
    jugadaj1 = 0;
    jugadaj2 = 0;
    jugadaempate = 0;
};
*/



    //ancla al inicio
document.getElementById('arriba').addEventListener('click', function() {
    event.preventDefault();
        window.scrollTo({
        top: 0,
        behavior: "smooth"
});
    });