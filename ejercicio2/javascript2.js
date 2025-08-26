// let num1 = 19
// if (num1 > 18){
//     document.write("puede sacar el carnet de manejo")
// } else{
//     document.write("Debes ser mayor a 18 años para sacar la licencia")
// }

// let nota = parseInt(prompt("Ingresa la nota del 0 al 10"))

// if (nota >= 0 && nota <= 10){
//  if (nota <= 2){
//      alert("Nota deficiente")
//     }
//     else if (nota <= 4){
//      alert("Nota insuficiente")
//     }
//      else if(nota <= 6){
//         alert ("suficiente")
//     }
//     else if(nota === 7){
//         alert ("bien")
//     }
//     else if (nota <= 9 ){
//      alert ("notable")
//     }
//     else if(nota === 10){
//        alert ("Sobresaliente")
//     }
// }
// else{
//         alert("debe ser una nota entre 0 y 10")
//     }

// let cadenas =[]
// while (true){
//     let texto = prompt("Ingrese una cadena de texto (o pulsa cancelar para terminar)")
// if (texto === null){
//   break;
// }
// cadenas.push(texto);
// }
// alert(cadenas.join("-"));

// let cadena = []

// while (true){
//     let numero =promt("ingresa un numero (o pulsa cancelar para terminar)")
//     if (numero === null){
//         break;
//     }
//     cadena.push(numero);
// }
// alert(cadena.join("-"));

// let suma = 0
// let numero;

// while(true){
//     let numero =prompt("ingresa tu numero (o pulsa cancelar para terminar)")
//     if (numero === null){
//         break;
//     }
//     let valor = Number(numero);

//     if(isNaN(valor)){
//         alert("ingresa un numero valido")
//     }
//     else{
//         suma += valor;
//     }

// }
// alert("La suma total de los numero es: " +suma)

// const letra = ["T","R","W","A","G","M","Y","F","P","D","X","B","N","J","Z","S","Q","V","H","L","C","K","E"]
// while(true){
//     let entrada = promt("introduce tu numero de dni (0- 99.999.999): ");

//     if (entrada ===null){
//         alert ("Programa finalizado.");
//         break;
//     }
// let numero = parent(entrada);

// if (isNaN(numero)){
//     alert("No has introducido un numero valido.")
//     continue;
// }

// let resto = numero % 23;
// let letra = letras[resto];

// alert (`El DNI completo es ${numero}-${letra}`);
// }

// for (let i = 1; i<= 30; i++){
//     document.writeln(String(i).repeat(i) + "<br>");
// }

// let numero = parseInt(prompt("Ingresa un numero del 1 al 50"));
// if (numero  > 50) numero = 50;
// for (let i = numero; i  >= 1 ; i--){
//     document.writeln(String(i).repeat(i) + "<br>");
// }

// let numero = parseInt(prompt("ingresa un numero menor a 50"))
// if (numero > 50 ) numero = 50;
// for(let i = 1; i<=numero; i++){
//     let linea ="";
//     for (let j = 1; j <=i;j++){
//       linea +=j;
//     }
//   document.writeln(linea + "<br>" );
// }
// for (let i=1; i <= 500; i++){
//     let texto = i;
//     if (i % 4 === 0) texto += "(multiplo de 4)";
//     if (i % 9 === 0) texto += "(Multiplo de 9)";

//     document.write(texto + "<br>");

//     if( i % 5 === 0){
//         document.writeln("------------------------ -<br>")
//     }
// }

// let filas = parseInt(prompt("Introduce número de filas:"));
// let columnas = parseInt(prompt("Introduce número de columnas:"));
// let total = filas * columnas;

// document.write("<table border='1' cellspacing='0'>");
// for (let i = 0; i < filas; i++) {
//   document.write("<tr>");
//   for (let j = 0; j < columnas; j++) {
//     document.write("<td>" + total + "</td>");
//     total--;
//   }
//   document.write("</tr>");
// }
// document.write("</table>");

// let nombres = [];
// let edades = [];

// for (let i = 1; i <= 3; i++) {
//   nombres.push(prompt("Introduce el nombre " + i + ":"));
//   edades.push(parseInt(prompt("Introduce la edad de " + nombres[i-1] + ":")));
// }

// let maxEdad = Math.max(...edades);
// let indice = edades.indexOf(maxEdad);

// document.write("El mayor es " + nombres[indice] + " con " + maxEdad + " años.");

// let aleatorio = Math.floor(Math.random() * 99) + 1;
// document.write("Número aleatorio: " + aleatorio);

// let texto = prompt("Introduce un texto:");
// document.write(texto.toUpperCase());

// let texto = prompt("Introduce un texto:");
// let resultado = "";

// for (let i = 0; i < texto.length; i++) {
//   resultado += texto[i];
//   if (i < texto.length - 1) resultado += "-";
// }

// document.write(resultado);

// let texto = prompt("Introduce un texto:").toLowerCase();
// let contador = 0;
// let vocales = "aeiouáéíóú";

// for (let i = 0; i < texto.length; i++) {
//   if (vocales.includes(texto[i])) contador++;
// }

// document.write("Número de vocales: " + contador);

// let texto = prompt("Introduce un texto:");
// let invertido = texto.split("").reverse().join("");
// document.write(invertido);

// let texto = prompt("Introduce un texto:").toLowerCase();
// let vocales = "aeiouáéíóú";
// let posicion = -1;

// for (let i = 0; i < texto.length; i++) {
//   if (vocales.includes(texto[i])) {
//     posicion = i + 1; // se suma 1 para posición "humana"
//     break;
//   }
// }

// if (posicion !== -1) {
//   document.write("La primera vocal está en la posición: " + posicion);
// } else {
//   document.write("No se encontraron vocales.");
// }