// The constructor method is a special method for creating and initializing an object created with a class. 
// There can only be one constructor method in a class. 
// A SyntaxError will be thrown if the class contains more than one occurrence of a constructor method.
// it runs automatically when a new object is created.

class Person {
    constructor(name, email){
        this.name = name;
        this.email = email;
    }
}
console.log(Person)
