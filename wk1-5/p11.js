// Polymorphism is the ability of a function to take on many forms. 
// In JavaScript, this can be achieved through function overloading, where a function can have different implementations based on the number or type of arguments passed to it.
// It allows different classes to be treated as instances of the same parent class through a common interface, enabling code to be more flexible and reusable.
// It is most seen thorugh method overriding, where a child class provides a specific implementation of a method that is already defined in its parent class.

// Parent class(The interface)
class Animal {
    constructor(name) {
        this.name = name;
    }

    makeSound() {
        console.log("The animal makes a generic noise.");
    }
}

//Child class 1: Overriding the method 
class Dog extends Animal {
    makeSound() {
        console.log(`${this.name} says: woof! woof!`);
    }
}
//Child class 2: Overriding the method differently
class Cat extends Animal {
    makeSound() {
        console.log(`${this.name} says: meow!`);
    }
}

// polymorphism in action
const myPets = [new Dog("Buddy"), new Cat("Whiskers"), new Dog("Rex")];

// We treat them all as "Animals", but they behave as their specific types 
myPets.forEach(Animal => {
    Animal.makeSound();
})
/* Output:
Buddy says: woof! woof!
Whiskers says: meow!
Rex says: woof! woof!
*/