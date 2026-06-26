/**Function
 * resuable block of code that performs a specific task
 */



const a= 10;
const b= 20;
const c = 10;

console.log(a+b) // 30

console.log(a+c) //20


function add(x: number, y: number): number{
    return x+y;
}

//function methodname(parameters): return type 
// function body
//}


//function declaration
function greet(name: string): void{
console.log('Hello, ${name}!');
    
}


greet("Rekha") //Hello, Rekha!

//funciton with parameter and return type
function multiply(x:number, y: number): number{
    return x * y;
}

multiply(a,b) //200
multiply(a,c) //100

//function with optional parameter
function greet2(name: string, message?: string): void{
if (message){
    console.log(`Hello, ${message} ${name}`);
} else {
    console.log(`Hello, ${name}!`);
}
}


greet2("Rekha") //Hello, Rekha!
greet2("Rekha", "welcome") //Hello, welcome Rekha!  


/**
function greet3(name: string, greeting : string , message?: string, name2?: string): void {
    if (message) {
        console.log(`${greeting}, ${message} ${name}!`);

    } else {
        console.log(`${greeting}, ${name}!`);
    }
}

greet3("Rekha") //Hello, Rekha!
greet3("Rekha", "welcome") //Hello, welcome Rekha!
greet3("Rekha", "welcome", "Hi") //Hello, welcome Rekha!

*/


//default parameter

function greet4(name: string, message: string = "hai"): void {
    console.log(`Hello, ${message} ${name}!`);
}

greet4("Rekha") //Hello, hai Rekha!
greet4("Rekha", "welcome") //Hello, welcome Rekha!




function greet5(name: string, greeting : string = "hai", message?: string ):void{
    console.log(`welcome, ${greeting}, ${message} ${name}!`);
   
}


greet5("Rekha") //welcome, hai,  Rekha!
greet5("Rekha", "Hello") //welcome, Hello,  Rekha!
greet5("Rekha", "G", "Hi") //welcome, G, Hi Rekha!


