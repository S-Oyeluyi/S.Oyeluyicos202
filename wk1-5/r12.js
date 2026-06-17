// Object literal
const student = {
    name: "Ada",
    age: 20,
    greet() {
        return `Hello, I'm ${this.name}`;
    }
};

console.log(student.name);    
console.log(student["age"]);   
console.log(student.greet());  