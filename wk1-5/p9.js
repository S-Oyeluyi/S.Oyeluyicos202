// Encapulation is about hiding the internal details of an object and only exposing a public interface.
// It is a way to protect the data and behavior of an object from outside interference and misuse.
// It is a way to create a clear separation between the internal implementation of an object and the external interface that it provides to the outside world.
// It also about bundling the data and the methods together and restricting  direct access to some of the object's components.

// prefixing the property with # makes it private and only accessible within the class.
class BankAccount {
    #accountBalance = 0; // private property to store the account balance

    deposit(amount){
        this.#accountBalance += amount; // method to deposit money into the account
    }
}