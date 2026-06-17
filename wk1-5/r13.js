//Destructuring is a convenient way to extract values from arrays or properties from objects into distinct variables. 
// It allows for cleaner and more readable code.

const student = {
    name: "Ada",
    age: 20,
    course: "CSC 202"
};

const { name, age } = student; 

console.log(name);
console.log(age);
console.log(student.course);