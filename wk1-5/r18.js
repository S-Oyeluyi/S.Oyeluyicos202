//inheritance
// Parent class
class Hero {
    constructor(name) {
        this.name = name;
    }
    
    move() {
        console.log(`${this.name} moves forward.`);
    }
}

// Child class
class Mage extends Hero {
    constructor(name, spellType) {
        super(name);  // Call parent constructor
        this.spellType = spellType;
    }
    
    cast() {
        console.log(`${this.name} casts ${this.spellType}!`);
    }
    
    // Method overriding
    move() {
        super.move();  // Call parent method
        console.log(`${this.name} floats slightly off the ground.`);
    }
}

const gandalf = new Mage("Gandalf", "Fireball");
gandalf.move();   // Gandalf moves forward. / Gandalf floats...
gandalf.cast();   // Gandalf casts Fireball!