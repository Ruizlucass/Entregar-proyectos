// const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

// for(let i = 0; i < meses.length; i++){
//     console.log("mes numero " + (i+1) + " es " +meses[i]);
// }

// let ciudades = [];

// while (true){
//     let ciudad = prompt("Ingresa el nombre de una ciudad para agregar (o presiona cancelar para salir)");

//     if (ciudad === null){
//         break;
// }
//   ciudades.push(ciudad);
// }

// console.log("Ciudades ingresadas " +ciudades);
// document.write("Ciudades ingresadas " +ciudades)

// console.log("Cantidad de ciudades" +ciudades.length);
// document.write("Cantidad de ciudades" +ciudades.length)

// document.write("<p>Primera ciudad: "+ciudades[0] + "</p>");
// document.write("<p>Tercera ciudad "+ciudades[2] + "</p>");
// document.write("<p>Ultima ciudad "+ciudades[ciudades.length - 1]);

// ciudades.push["Paris"];
// console.log("Array despues de agregar paris:", ciudades)
// document.write("Array despues de agregar paris:", ciudades)

// console.log("Ciudad en segunda posicion es "+ciudades[1]);
// document.write("Ciudad en segunda posicion es "+ciudades[1]);

// ciudades[1] = "Barcelona"
// console.log("Array despues de agregar barcelona: "+ ciudades);
// document.write("Array despues de agregar barcelona: "+ ciudades);

// let dados = new Array(13).fill(0);

// for(let i = 0; i < 50; i++){
//   let dado1 = Math.floor(Math.random() * 6) + 1;
//   let dado2 = Math.floor(Math.random() *6) +1
//   let suma = dado1 + dado2;

//   dados[suma]++;
// }

// for (let suma = 2; suma <= 12; suma++){
//   console.log(`La suma de ${suma} salio ${dados[suma]} veces`);
// }

// function parOImpar(numero){
// if (numero % 2 === 0){
//   return `El numero es ${numero} es par`
// } else{
//   return `El numero es ${numero} es impar`
// }
// }

// let resultado1 = parOImpar(4);
// console.log(resultado1);

// let resultado2 = parOImpar(9);
// console.log(resultado2);

// function mostrarInformacion(cadena){
//   if (cadena === cadena.toUpperCase()){
//     console.log("La cadena esta formada en Mayuscula")
//   }else if(cadena === cadena.toLowerCase()){
//    console.log("la cadena esta formada por Minusculas")
//   } else{
//     console.log("La cadena esta formada por Mayusculas y Minusculas")
//   }
// }

// function calcularPerimetro(a,b){
//   return 2 * (a+b);
// }
// let ladoA = parseFloat(prompt("Ingrese el valor del primer lado"));
// let ladoB = parseFloat(prompt("Ingrese el valor del segundo lado"));

// let perimetro = calcularPerimetro(ladoA, ladoB);

// alert(`El perimetro del rectangulo es ${perimetro}`);
// console.log(`el perimetro del rectangulo es: ${perimetro}`)

// function tablaMultiplicar(multiplicar){
//   for (let i=1; i<=10; i++){
//     let resultado = numero * i;
//     console.log(`${numero} x ${i} = ${resultado}`);
//   }
// }
// let numeroIngresado = parseInt(prompt("Ingresa un número para ver su tabla de multiplicar:"));
// mostrarTabla(numeroIngresado);
