// Abstraction
class CoffeeMachine {
    constructor(type) {
        this.type = type;
    }
    
    // Private methods (hidden)
    #heatWater() {
        return "Heating water to 90°C...";
    }
    
    #grindBeans() {
        return `Grinding ${this.type} beans...`;
    }
    
    // Public method (only what user sees)
    brew() {
        console.log(this.#heatWater());
        console.log(this.#grindBeans());
        console.log(`Your ${this.type} is ready! ☕`);
    }
}

const machine = new CoffeeMachine("Espresso");
machine.brew();  // Works
// machine.#heatWater() - ERROR! Cannot access private method