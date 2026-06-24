/**
 * 
 * class - A class is a blueprint for creating objects. It defines the properties and methods that an object can have. In TypeScript, you can define a class using the class keyword.
 */

class Person {
    id: number;
    name: string;
    constructor(id: number, name: string) {
        this.id = id;   
        this.name = name;
    }

    display(): void {
        console.log(ID: ${this.id}, Name: ${this.name});
    }
}

//creating an instance of the Person class
let person1  = new Person(1, "Rekha");
person1.display() // ID: 1, Name: Rekha

person1.id = 2;

/**
 * 
 * Encapsulation, Abstraction, Inheritance, Polymorphism
 * 
 * Encapsulation: The bundling of data and methods that operate on that data within a single unit (class). It restricts direct access to some of an object's components, which can prevent the accidental modification of data.
 */


class Employee {
    private id: number = 1;
    private name: string = "Rekha";
    private salary: number = 50000;

    getEmployeeDetails(): string {
        return ID: ${this.id}, Name: ${this.name}, Salary: ${this.salary};
    }
}

let emp = new Employee();
console.log(emp.getEmployeeDetails()) // ID: 1, Name: Rekha, Salary: 50000
// bconsole.log(emp.id) // Error: Property 'id' is private and only accessible within class 'Employee'.
// console.log(emp.name) // Error: Property 'name' is private and only accessible within class 'Employee'.
// console.log(emp.salary) // Error: Property 'salary' is private and only accessible within class 'Employee'.



/**
 * Inheritance: The ability of a new class (called a child class or subclass) to inherit properties and methods from an existing class (called a parent class or superclass). This promotes code reusability and establishes a natural hierarchical relationship between classes.
 */


class Manager extends Employee {
    private department: string = "IT";
    getManagerDetails(): string {
        return ${this.getEmployeeDetails()}, Department: ${this.department};
    }
}


let manager = new Manager();
console.log(manager.getManagerDetails());

/**
 * 
 * polymorphism - Same Method behaves differently
 * 
 * 
 */


class Animal{
    sound(){
        console.log("Animal Sound")
    }
}

class Dog extends Animal{
    sound(): void {
        console.log("Barking");
    }
}

class Cat extends Animal{
    sound(): void {
        console.log("Meow");
    }
}

class cow extends Animal{
    sound(): void {
        console.log("MAA")
    }
}


const animals : Animal[] = [new Dog(), new Cat()   ];
animals.forEach(animal =>{
    animal.sound();
})


/**
 * 
 * Interface - used to define the structure or blueprint of an object
 * 
 * properties 
 */


interface Employee2{
    id:number;
    name: string;
}

// class Fathima implements Employee2{
//     id = 1;
//     name = "Rekha"
// }


// const emps = new Rekha();
// console.log(emps.id, emps.name )


class Rekha implements Employee2{
    constructor(public id: number, public name: string){

    }


}


const emps = new Rekha(1, "Rekha")

//optional properties


interface Emp {
    id: number;
    name: string;
    phone?: number;
}

const user: Emp = {
    id: 3,
    name :"Rekha",
    phone: 902830482
}


//Readonly properties


interface emo {
    readonly id:number;
    name: string;
}

const users:emo ={
    id:23,
    name:"fafd"
}
//users.id = 32;
users.name="FAfs"