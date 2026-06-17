// Polymorphism
class Animal {
    makeSound() {
        console.log("Generic animal sound");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Woof! Woof! 🐕");
    }
}

class Cat extends Animal {
    makeSound() {
        console.log("Meow! 🐈");
    }
}

const pets = [new Dog(), new Cat(), new Dog()];
pets.forEach(pet => pet.makeSound());
// Woof! Woof! 🐕
// Meow! 🐈
// Woof! Woof! 🐕