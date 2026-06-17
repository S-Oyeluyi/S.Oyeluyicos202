//inheritance allows a class to inherit properties and methods from another class. 
// The class that inherits is called the child class or subclass, while the class being inherited from is called the parent class or superclass. 
// This promotes code reusability and establishes a natural hierarchical relationship between classes.
// super() is a keyword used to call the constructor of the parent class and access its properties and methods.

//Parent class
class Hero {
    constructor(name) {
        this .name = name;
    }

    move() {
        console.log(`${this.name} moves forward!`)
    }
}

//Child class that inherits from Hero
class Mage extends Hero {
    constructor(name, spellType) {
        //1. call the parent class constructor using super()
        super(name);
        //2. Now we can add child specific properties
        this.spellType = spellType;
    }

    cast(){
        console.log(`${this.name} casts ${this.spellType}!`)
    }
    move() {
        //3. Using super to call the parent's version of the move method
        super.move();
        console.log(`${this.name} floats slightly off the ground while moving.`);
    }
}
const gandalf = new Mage("Gandalf", "Fireball");
gandalf.move(); 
// output:
// Gandalf moves forward!
// Gandalf floats slightly off the ground while moving.