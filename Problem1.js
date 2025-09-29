class Calculator {
  constructor(a, b, operation) {
    this.a = a;
    this.b = b;
    this.operation = operation.toLowerCase();
  }

  calculate() {
    const operations = {
      add: () => this.a + this.b,
      addition: () => this.a + this.b,

      subtract: () => this.a - this.b,
      subtraction: () => this.a - this.b,

      multiply: () => this.a * this.b,
      multiplication: () => this.a * this.b,

      divide: () => (this.b === 0 ? "Error: Division by zero!" : this.a / this.b),
      division: () => (this.b === 0 ? "Error: Division by zero!" : this.a / this.b),
    };

    return operations[this.operation]
      ? operations[this.operation]()
      : "Invalid operation!";
  }
}

// Example usage:
let calc1 = new Calculator(10.5, 5.2, "add");
console.log("Result:", calc1.calculate()); // 15.7

let calc2 = new Calculator(20, 5, "divide");
console.log("Result:", calc2.calculate()); // 4

let calc3 = new Calculator(7, 3, "multiply");
console.log("Result:", calc3.calculate()); // 21
