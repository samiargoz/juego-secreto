/**conectar el JS con HTML a traves del DOM, en este caso usaremos queryselector
 * vamos a tomar una etiqueta que esta en el index llamado h1 y 
 * le vamos a atribuir a este objeto el nombre variable titulo 
 * Sale el nombre del juego en la pagina*/
//let titulo = document.querySelector("h1");
//titulo.innerHTML = "Juego del número secreto"

//Hacemos lo mismo para el parrafo despues del titulo, indicando que debe hacer el usuario
//let parrafo = document.querySelector("p");
//parrafo.innerHTML = "Indica un número del 1 al 10"

let numeroSecreto = 0;
//console.log(numeroSecreto);
//definir una variable para contador de intentos
let intentos = 0;
//Declarar lista de numeros sorteados
let listaNumerosSorteados = [];
let numeroMaximo = 10;


//al colocar el console en inico, sabremos el numero secreto desde el cargue inical de la pagina
console.log(numeroSecreto);

// crear funcion para optimizar lineas y codigos, y que se pueda utilizar la funcion x cantidad de veces
//se sugiere colocar retunr como buena practica para que retorne algo
function asignarTextoElemento (elemento,texto){
let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;
}

/**Crear funciones que hagan acciones, en este caso lo haremos con verificarIntento que esta en el index, 
desde el index la llamamos pero se crea en el .js*/
/**el valor que ingrese en el input que nombre valorUsuario quede guardado */
function verificarIntento (){
let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
//al usar typeof valido el tipo de dato que es cada variable, si son numerico, texto
//console.log(typeof(numeroDeUsuario));
//console.log(typeof(numeroSecreto));
//console.log(numeroSecreto);
//console.log(numeroDeUsuario);
console.log(intentos);
//Le pedimos que la consola compare el numero secreto con el valor ingresado, y triple === asi valida el dato y el tipo de dato
//console.log(numeroDeUsuario===numeroSecreto);
//Lo condicionamos para que valide si el numero ingrsado es mayor o menor al secreto
if (numeroDeUsuario===numeroSecreto){
    asignarTextoElemento("p",`Acertaste el número en ${intentos} ${(intentos ===1)? "vez" : "veces"}`);
    //activar el boton nuevo juego solo cuando el usuario acierte
    document.getElementById("reiniciar").removeAttribute("disabled");
}else {
    // El usuario no acerto
    if (numeroDeUsuario > numeroSecreto) {
        asignarTextoElemento("p","El número secreto es menor");
    } else {
        asignarTextoElemento("p","El número secreto es mayor");
    }     
    intentos++;
    limpiarCaja();
}
//alert("Click desde el botón");
return;
}

//Crear funcion para limpiar caja larga
//function limpiarCaja(){
//let valorCaja = document.querySelector("#valorUsuario");
//valorCaja.value="";
//}

//Crear funcion mas reducido
function limpiarCaja(){
document.querySelector("#valorUsuario").value="";
}


//Llamar otras funciones, para aplicar varios cambios al rango de numeros
// en este caso va a crear un numero secreto cada que se refresque pagina
/**function generarNumeroSecreto() {
    return Math.floor(Math.random()*10)+1;
}
function generarNumeroSecreto() {
    return Math.floor(Math.random()*10)+1;
}*/
//incluir la lista de numeros sorteados
function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //el usuario pueda sortear todos los numeros, pero antes preguntaremos si a sorteamos todos los numeros
    if (listaNumerosSorteados.length==numeroMaximo){
        asignarTextoElemento ("p", "ya se sortearon todos los números posibles");
    }else{
    //si el numero generado esta en la lista sigue generando otro numero secreto
        if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
        } else {
        //si el numero no esta en la lista lo agrega
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
    }
}

//funcion con condiciones inicales
function condicionesIniciales(){
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto ();
    intentos = 1;
}

//definir funcion de reiniciar juego
function reiniciarJuego(){
    //Limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros
    //generar el número aleatorio
    //Inicializar el número de intentos
    condicionesIniciales();
    //Deshabilitar el boton de Nuevo Juego, solo se habilita cuando acierta
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

//Llamar el evento
//asignarTextoElemento("h1", "Juego del número secreto");
//asignarTextoElemento("p", "Indica un número del 1 al 10");

condicionesIniciales();