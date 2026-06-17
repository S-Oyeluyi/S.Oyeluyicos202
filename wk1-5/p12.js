// Abstraction is the practice of hiding complex implementation details and exposing only the necessary features of an object or system. 
// It allows developers to focus on what an object does rather than how it does it, making code easier to use and maintain.

class CoffeeMachine {
    constructor(type) {
        this.type = type;
    }
    // Private methods (The "How"- hidden from the user)
    #heatWater() {
        return "Heating water to 90°C...";
    }

    #grindBeans() {
        return `Grinding $(this.type) beans finely...`
    }

    #extractCoffee() {
        return "Passing pressurized water through grounds...";
    }

    //Public method (The "What"- the only thing the user sees)
    brew() {
        console.log("Starting the brewing process...")
        console.log(this.#heatWater());
        console.log(this.#grindBeans());
        console.log(this.#extractCoffee());
        console.log(`Your ${this.type} is ready!`);
    }
}

const myMachine = new CoffeeMachine("Espresso");

// The User only interacts with this:
myMachine.brew();

// The User CANNOT access these (it would thow an error):
// myMachine.#heatWater();
// myMachine.#grindBeans();
// myMachine.#extractCoffee();