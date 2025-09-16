// const auto ={
//     color: `Rojo`,
//     marca: `Toyota`,
//     modelo: `Corolla`,
//     encendido: false,

//     encender(){
//         if(this.encendido){
//             console.log("El auto esta encendido")
//         }else {
//             this.encendido = true;
//             console.log("Has encendido el auto")
//         }
//     },

//     apagado(){
//         if(!this.apagado){
//             console.log("El auto esta apagado")
//         }else{
//             this.apagado = false;
//             console.log("El auto esta apagado") 
//         }
//     },
//     estado(){
//         if(this.encendido){
//             console.log("el auto esta encendido")
//         }else{
//             console.log("el auto esta apagado")
//         }
//     }

// }

// const compu={
//     marca: `exo`,
//     procesador: `i7`,
//     ram:`32gb`,
//     estado: false,

//     encender(){
//      if(this.estado){
//         console.log("la computadora esta encendida")
//      }else{
//         this.estado = true;
//         console.log("has encendido a la computadora")
//      }
//     },

//     apagar(){
//         if(!this.estado){
//             console.log("La computadora esta apagada")
//         }else{
//             this.estado = false;
//             console.log("has apagado la computadora")
//         }
//     },

//     estados(){
//         if(this.estado){
//           console.log("la computadora esta encendida")
//         }else{
//             console.log("la computadora esta apagada")
//         }
//     },
//     caracteristicas(){
//         console.log(this.compu)
//     }
// }

// const cuenta ={
//     titual: "alex",
//     saldo: 0,

//     ingresar(cantidad){
//         if (cantidad > 0){
//             this.saldo += cantidad;
//             console.log(`se ingresaron $${cantidad} a la cuenta.`)
//         } else{
//             console.log("La cantidad ingresada debe ser mayor a 0")
//         }
//     },

//     extraer(cantidad){
//         if (cantidad > 0 && cantidad <= this.saldo){
//             this.saldo -= cantidad;
//             console.log(`se retiraron $${cantidad} de la cuenta`);
//         } else {
//             console.log("no se puede retirar esa cantidad")
//         }
//     },

//     informar(){
//         console.log(`Titual: ${this.titual}, Saldo: $${this.saldo}`);
//     }
// };

// cuenta.informar();
// cuenta.ingresar(1000);
// cuenta.extraer(300);
// cuenta.informar();

// class rectangulo {
//     constructor(alto, ancho){
//         this.ancho = ancho;
//         this.alto = alto;
//     }

//     mostrarDimensiones(){
//       console.log(`Ancho: ${this.ahcho}, Alto:${this.alto}`);
//     }
//     setAncho(){
//         this.ancho = nuevoAncho;
//     }
//     setAlto(){
//         this.alto = nuevoAlto;
//     }
//     calcularPerimetro(){
//         return 2 * (this.ancho + this.alto);
//     }
//     calcularArea(){
//         return this.ancho * this.alto;
//     }
// }
// let ancho = parseFloat(prompt("ingrese el ancho del rectangulo"));
// let alto = parseFloat(prompt("ingrese el ancho del rectangulo"));

// const rect1 = new rectangulo(ancho, alto);

// rect1.mostrarDimensiones();
// console.log("Perimetro", rect1.calcularPerimetro());
// console.log("Area", rect1.calcularArea());

// let nuevoAncho = parseFloat(prompt("ingrese un nuevo valor de ancho"));
// let nuevoAlto = parseFloat(prompt("ingrese un nuevo valor del alto"));

// rect1.setAncho(nuevoAncho);
// rect1.setAlto(nuevoAlto);

// rect1.mostrarDimensiones();
// console.log("nuevo perimetro", rect1.calcularPerimetro());
// console.log("nuevo Area", rect1.calcularArea());

// class producto{
//   constructor(codigo,nombre,precio){
//     this.codigo = codigo;
//     this.nombre = nombre;
//     this.precio = precio;
//   }
//   imprimirDatos(){
//    console.log(`Codigo ${this.codigo}, Nombre${this.nombre}, Precio${this.precio}`)
//   }
// }
// let producto1 = new producto(1, "Mouse", 5000);
// let producto2 = new producto(2, "Gabinete", 13600);
// let producto3 = new producto(3, "Monitor", 19200);

// let productos = [producto1, producto2, producto3];

// for(let i= 0; i< productos.length; i++){
//     productos[i].imprimirDatos();
// }


// class persona{
//   constructor(nombre,edad,DNI,sexo,peso,altura,nacimiento){
//    this.nombre = nombre;
//    this.edad = edad;
//    this.DNI = DNI;
//    this.sexo = sexo;
//    this.peso = peso;
//    this.altura = altura;
//    this.nacimiento = nacimiento;

    
//   }

//   generaDNI(){
//     return Math.floor(10000000 + Math.random ()* 90000000);
//   }

//   esMayorDeEdad(){
//    if(this.edad >= 18){
//       console.log(`la persona ${this.nombre} es mayor de edad`);
//    } else{
//     console.log(`la persona ${this.nombre} es menor de edad`);
//    }
//   } 

//   mostrarGeneracion(){
//    let generacion = "";
//    let rasgo = "";

//         if (this.nacimiento >= 1994 && this.nacimiento <= 2010) {
//             generacion = "Generación Z";
//             rasgo = "Irreverencia";
//         } else if (this.nacimiento >= 1981 && this.nacimiento <= 1993) {
//             generacion = "Generación Y (Millennials)";
//             rasgo = "Frustración";
//         } else if (this.nacimiento >= 1969 && this.nacimiento <= 1980) {
//             generacion = "Generación X";
//             rasgo = "Obsesión por el exito";
//         } else if (this.nacimiento >= 1949 && this.nacimiento <= 1968) {
//             generacion = "Baby Boom";
//             rasgo = "Ambición";
//         } else if (this.nacimiento >= 1930 && this.nacimiento <= 1948) {
//             generacion = "Silent Generation (niños de la posguerra)";
//             rasgo = "Austeridad";
//         } else {
//             generacion = "Desconocida";
//             rasgo = "N/A";
//         }

//         console.log(`${this.nombre} pertenece a la ${generacion}. Rasgo característico: ${rasgo}.`);
//     }

//     mostrarDatos() {
//         console.log(`📋 Datos de la persona:
//         Nombre: ${this.nombre}
//         Edad: ${this.edad}
//         DNI: ${this.dni}
//         Sexo: ${this.sexo}
//         Peso: ${this.peso} kg
//         Altura: ${this.altura} m
//         Año de Nacimiento: ${this.nacimiento}`);
//     }
// }

// class Libro {
//     constructor(isbn, titulo, autor, numeroPaginas) {
//         this._isbn = isbn;
//         this._titulo = titulo;
//         this._autor = autor;
//         this._numeroPaginas = numeroPaginas;
//     }

//     // Getters y Setters
//     get isbn() { return this._isbn; }
//     set isbn(value) { this._isbn = value; }

//     get titulo() { return this._titulo; }
//     set titulo(value) { this._titulo = value; }

//     get autor() { return this._autor; }
//     set autor(value) { this._autor = value; }

//     get numeroPaginas() { return this._numeroPaginas; }
//     set numeroPaginas(value) { this._numeroPaginas = value; }

    
//     mostrarLibro() {
//         console.log(`El libro "${this._titulo}" con ISBN ${this._isbn} creado por el autor ${this._autor} tiene ${this._numeroPaginas} páginas.`);
//     }
// }


// let libro1 = new Libro("978-3-16-148410-0", "Cien años de soledad", "Gabriel García Márquez", 471);
// let libro2 = new Libro("978-0-14-143960-0", "Orgullo y prejuicio", "Jane Austen", 279);


// libro1.mostrarLibro();
// libro2.mostrarLibro();


// if (libro1.numeroPaginas > libro2.numeroPaginas) {
//     console.log(`📖 El libro "${libro1.titulo}" tiene más páginas.`);
// } else if (libro2.numeroPaginas > libro1.numeroPaginas) {
//     console.log(`📖 El libro "${libro2.titulo}" tiene más páginas.`);
// } else {
//     console.log("Ambos libros tienen la misma cantidad de páginas.");
// }
// class Contacto {
//     constructor(nombre, telefono) {
//         this.nombre = nombre;
//         this.telefono = telefono;
//     }
// }

// class Agenda {
//     constructor(tamano = 10) {
//         this.tamano = tamano;
//         this.contactos = [];
//     }

    
//     aniadirContacto(contacto) {
//         if (this.agendaLlena()) {
//             console.log(" La agenda está llena. No se puede añadir más contactos.");
//         } else if (this.existeContacto(contacto)) {
//             console.log(" El contacto ya existe.");
//         } else {
//             this.contactos.push(contacto);
//             console.log(` Contacto ${contacto.nombre} añadido.`);
//         }
//     }

//     existeContacto(contacto) {
//         return this.contactos.some(c => c.nombre === contacto.nombre);
//     }

   
//     listarContactos() {
//         console.log(" Lista de contactos:");
//         this.contactos.forEach(c => console.log(`${c.nombre} - ${c.telefono}`));
//     }

   
//     buscarContacto(nombre) {
//         let contacto = this.contactos.find(c => c.nombre === nombre);
//         if (contacto) {
//             console.log(` El teléfono de ${nombre} es ${contacto.telefono}`);
//         } else {
//             console.log(" Contacto no encontrado.");
//         }
//     }

  
//     eliminarContacto(contacto) {
//         let indice = this.contactos.findIndex(c => c.nombre === contacto.nombre);
//         if (indice !== -1) {
//             this.contactos.splice(indice, 1);
//             console.log(` Contacto ${contacto.nombre} eliminado.`);
//         } else {
//             console.log(" No se pudo eliminar, el contacto no existe.");
//         }
//     }

    
//     agendaLlena() {
//         return this.contactos.length >= this.tamano;
//     }

    
//     huecosLibres() {
//         console.log(` Quedan ${this.tamano - this.contactos.length} huecos libres.`);
//     }
// }


// let agenda = new Agenda(3);
// let c1 = new Contacto("Harry", "12345");
// let c2 = new Contacto("Lucas", "67890");

// agenda.aniadirContacto(c1);
// agenda.aniadirContacto(c2);
// agenda.listarContactos();
// agenda.buscarContacto("Harry");
// agenda.huecosLibres();
// agenda.eliminarContacto(c1);
// agenda.listarContactos();

// class Persona{
//     constructor(nombre,edad,profesion){
//         this.nombre = nombre;
//         this.edad = edad;
//         this.profesion = profesion

//     }

//     saludar(){
//         console.log(`hola mi nombre es ${this.nombre} y tengo ${edad} años y mi profesion es ${this.profesion}`)
//     }
//     despedirse(){
//         console.log(`Adios se despide ${this.nombre}`)
//     }
    
// }

// let persona1 = new Persona("Harry", 21, "Arquitecto")
// let persona2 = new Persona("Pedro", 20 , "programador")

// persona1.saludar()
// persona1.despedirse()
// persona2.saludar()
// persona2.despedirse()

// class Animal{
//     constructor(nombre,edad){
//         this.nombre = nombre;
//         this.edad = edad;

//     }
//     emitirSonido(){
//         console.log("el animal hace sonido")
//     }

// }
// class perro extends Animal{
//   emitirSonido(){
//     console.log("guau guau");
//   }
// }

// class gato extends Animal{
//     emitirSonido(){
//         console.log("Miau Miau")
//     }
// }

// let perro = new perro("Firulais", 7);
// let gato = new gato("Nala", 5);

// perro.emitirSonido()
// gato.emitirSonido()

// class Avion {
//     constructor(nombre, capacidad, destino) {
//         this.nombre = nombre;
//         this.capacidad = capacidad;
//         this.destino = destino;
//         this.pasajeros = [];
//     }

//     abordar(pasajero) {
//         if (this.pasajeros.length < this.capacidad) {
//             this.pasajeros.push(pasajero);
//             console.log(` Pasajero ${pasajero} abordó el avión ${this.nombre}.`);
//         } else {
//             console.log(` El avión ${this.nombre} está lleno.`);
//         }
//     }
// }

// class Aeropuerto {
//     constructor(nombreAeropuerto) {
//         this.nombreAeropuerto = nombreAeropuerto;
//         this.aviones = [];
//     }

//     agregarAvion(avion) {
//         this.aviones.push(avion);
//         console.log(` Avión ${avion.nombre} agregado al aeropuerto.`);
//     }

//     buscarAvion(nombre) {
//         let avion = this.aviones.find(a => a.nombre === nombre);
//         if (avion) {
//             console.log(` Avión encontrado: ${avion.nombre}, destino ${avion.destino}, capacidad ${avion.capacidad}`);
//             return avion;
//         } else {
//             console.log(" Avión no encontrado.");
//             return null;
//         }
//     }
// }


// let aeropuerto = new Aeropuerto("Aeropuerto Internacional");

// let avion1 = new Avion("Condor", 2, "Madrid");
// let avion2 = new Avion("Albatros", 3, "Roma");
// let avion3 = new Avion("Halcón", 1, "Tokio");

// aeropuerto.agregarAvion(avion1);
// aeropuerto.agregarAvion(avion2);
// aeropuerto.agregarAvion(avion3);


// let avionEncontrado = aeropuerto.buscarAvion("Condor");
// if (avionEncontrado) {
//     avionEncontrado.abordar("Harry");
//     avionEncontrado.abordar("Lucas");
//     avionEncontrado.abordar("Juan"); 
// }




  