// Encapsulation

class BankAccount {
    #accountBalance = 0;  // Private property (ES2020)
    
    deposit(amount) {
        this.#accountBalance += amount;
    }
    
    getBalance() {
        return this.#accountBalance;
    }
}

const account = new BankAccount();
account.deposit(100);
// account.#accountBalance - ERROR! Cannot access private field
console.log(account.getBalance());
