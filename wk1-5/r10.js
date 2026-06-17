// Arrow function (ES6)
const add = (a, b) => a + b;

// Arrow function with body
const multiply = (a, b) => {
    let result = a * b;
    return result;
};

// Single parameter - parentheses optional
const square = x => x * x;

// Test with values
console.log(add(5, 3));        
console.log(multiply(4, 6));   
console.log(square(7));        
