let employee = {
    id:100,
    name:"James",
    Desiganation: "Manager",
}

console.log(employee.id);
console.log(employee.name);
console.log(employee.Desiganation);

/////

const add = (a: number, b: number): number => {
    return a + b;
}

const subtract = (a: number, b: number): number => {
    return a - b;
};

const multiply = (a: number, b: number): number => {
    return a * b;
};

const divide = (a: number, b: number): number => {
    return a / b;
};

console.log(add(3, 5));
console.log(subtract(10, 5));
console.log(multiply(3, 4));
console.log(divide(10, 2));

/////


//Predict the output

const person = {
  name: "Fathima",

  greet() {
    console.log(this.name);
  }
};

const greetFn = person.greet;

greetFn();

console.log(person.name); // Fathima
console.log(person.greet()); // Fathima
