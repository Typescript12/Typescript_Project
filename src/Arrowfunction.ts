 const student = {
    name: "John",

    //    showName: () => {

        showName: function() {  
        console.log(this.name);
    }
};

student.showName();
console.log(student.name); // John



const person1 ={
    name: "Rekha",

    //greet: () => {

       greet: function() {
        console.log(this.name);
    }
};

person1.greet();  
console.log(person1.name); // Rekha



 const add = (a: number, b: number): number => {
    return a + b;
}
console.log(add(5, 10)); // 15


let name = "Global";

const person = {
    name: "Local",

    greet: () => {
        console.log(name);
    }
};

person.greet();
console.log(person.name); // Local

