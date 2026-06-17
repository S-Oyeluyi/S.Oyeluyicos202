// OOP
class Person {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    
    greet() {
        return `${this.name} says hello!`;
    }
}

const user1 = new Person("Francis", "francis@gmail.com");

console.log(user1.name);   
console.log(user1.greet()); 
console.log(user1.email);
