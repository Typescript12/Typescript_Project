 /* var

 * 2. let

 * 3. const

 * 

 * var - function scoped, can be re-declared and updated, hoisted to the top of the function

 * let - block scoped, can be updated but not re-declared, not hoisted to the top of the block

 * const - block scoped, cannot be updated or re-declared, not hoisted to the top of the block

 * 

 * 

 * 

 */

 

var x = 10;

var x = 12; //re-declaration is allowed with var

console.log(x) // 12

x =24; //re-assignment/update is allowed with var

console.log(x) // 24

if(true){

    var y = 20; //var is function scoped, so it is accessible outside the block

}

console.log(y) // 20

 

function test(){

    var z = 30; //var is function scoped, so it is accessible outside the block

    console.log(z) // 30

}

test();

// console.log(z) // Error: z is not defined

greet();

function greet(){

    console.log("Hello, World!");

}

 

let u;

console.log(u) // undefined

let a = 10;

//let a =12;

a= 12;

if(true){

    let b = 20; //let is block scoped, so it is not accessible outside the block

}

//console.log(b) // Error: b is not defined

 

 

const c =10;

//c =12;

// const d; // Error: const declarations must be initialized

if(true){

    const e = 20; //const is block scoped, so it is not accessible outside the block

}       

//console.log(e)