class Hero {
    constructor(name, level) {
        this.name = name; // initializing a property called name with the value passed as an argument
        this.level = level; // initializing a property called level with the value passed as an argument
    }

    greet() {
        return `${this.name} says hello!`;
    }
}

// "new" triggers the constructor method to run and creates a new instance of the Hero class
const player1 = new Hero("Aragon", 10);
console.log(player1.name); // Output: Aragon
console.log(player1.level);