//se puede llamar antes de definirse (hoisting)
console.log(sumar(3,5))
function sumar (a, b) {
    return a +b
}