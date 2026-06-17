// An object is an instance of a class. 
// It is a collection of properties and methods. 
// It is a data structure that can hold multiple values. 
// It is a way to group related data and functions together. 
// It is a way to create reusable code. 
// It is a way to model real-world entities in code.

class Person {
    constructor(name, email) {
        this.name = name
        this.email = email
    }
}

const user1 = new Person("Francis", "Francis@gmail.com")
console.log(user1.name)
console.log(user1.email)