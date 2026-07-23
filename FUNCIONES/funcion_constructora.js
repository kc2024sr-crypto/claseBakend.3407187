//funcionque permite crear una especie de clase con sus atributos y luego instanciar 
function persona(nombre, edad){
    this.nombre= nombre
    this.edad = edad
}
const usuario = new persona ("juan",30)
console.log(usuario.nombre, usuario.edad)