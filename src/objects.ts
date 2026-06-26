/**
 * 
 * Objects - collection of key value pairs used to store related data together 
 * 
 */


let employee = {
    id:100,
    name:"John",
    age:30,
}


console.log(employee.id);

//object type annotation

const emp: {id:number, name:string, age?:number} = {
 id:101,
 name:"John",
 
}

//interface with objects

interface Employee {
    id:number,
    name:string,
    age?:number
}

const employee1:Employee = {
    id:102,
    name:"John",
    age:30
}

const employee2:Employee = {
    id:103,
    name:"Doe",
}

console.log(employee1.name);
console.log(employee2["name"]);


//Adding properties dynamically


const person:any ={
    name : "Rekha"
}


person.age = 30;

console.log(person);

//object destructing = extracting properties from an object and assigning them to a variable

const id2 = employee1.id;

const {id, name} = employee1
console.log(id, name);

//default values


const { name: firstName, age = 30 } = employee1

console.log(firstName, age);

console.log(employee1.name);


//Function in objects

const employee3 = {
    id:104,
    name:"John",
    age:30,
    display: function(){
        console.log(this.id, this.name);
    }
}