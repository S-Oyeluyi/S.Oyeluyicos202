// Parameters with default values
function greet(name = "Guest") {
    return `Hello ${name}`;
}

// Rest parameters
function sumAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
sumAll(1, 2, 3, 4);

console.log(greet());           
console.log(greet("Alice"));
console.log(sumAll(1, 2, 3, 4));
