let age: number = 25;
console.log(age)

let name = " Rekha";
console.log(name)


let isloggedin : boolean= false;
console.log(isloggedin)

let sonage : number = 24
console.log(age + sonage) // 49




//Array - 
//Stores multiple values of the same type
let marks: number[] = [90,80,100];
//or
//let marks1: Array<number> = [90,80,100];
/**
 * 
 * Tuple -
 * A tuple is a special type of array that allows you to store values of different types in a specific 
 * order.
 * A tuple is defined using square brackets [] and the types of the elements are specified in order.
 */
let employee: [number, string, boolean] = [1, "Rekha", true];
employee[0] = 2; // valid
employee[1] = "john"; // valid
employee[2] = false; // valid
// employee[0] = "2"; // Type 'string' is not assignable to type 'number'.     
// employee[1] = 2; // Type 'number' is not assignable to type 'string'.
// employee[2] = "false"; // Type 'string' is not assignable to type 'boolean'.
// let student: [string, string] = ["Rekha", "john"];

/**
 * Enum -
 * An enum is a special type that allows you to define a set of named constants. 
 * Enums are defined using the enum keyword and can be used to represent a collection of related values.
 */
enum Color {
    Red,
    Green,
    Blue
}
let c: Color = Color.Green;
console.log(c) // 1
//Custom values
enum Status{
    Active = "ACTIVE",
    Inactive = "INACTIVE",
    Pending = "PENDING"
}
let s: Status = Status.Active;
console.log(s) // ACTIVE
enum Direction {
    Up = 1,
    Down,
}
let d: Direction = Direction.Down;

console.log(d) // 2
/**
 * Any -
 * The any type is a special type that allows you to assign any value to a variable. 
 * It is used when you want to opt-out of type checking for a particular variable.
 */
let data:any = 10;
console.log(data) // 10
data = "Rekha";
console.log(data) // Rekha
/**
 * Disables type checking
 * Used when the type of a variable is not known at the time of writing the code
 * Should be avoided as much as possible as it defeats the purpose of using TypeScript
 */

/**
 * Null and undefined -
 * Null and undefined are two special types in TypeScript that represent the absence of a value.
 * Null represents the intentional absence of any object value, while undefined represents the uninitialized state of a variable.
 * By default, both null and undefined are subtypes of all other types, which means you can assign 
 * null or undefined to any variable.
 * However, with the strictNullChecks option enabled, you cannot assign null or undefined to
 *  variables of other types unless explicitly allowed.
 */
let n: null = null;
let num;
console.log(num) // undefined
num = 10;
console.log(num) // 10
console.log(n) // null


/**

 unknown -
 * The unknown type is a type-safe counterpart of the any type. 
 * It represents any value but requires type checking before performing operations on it. 
 * You can assign any value to a variable of type unknown, but you cannot perform any operations 
 * on it without first checking its type.
 */
let value:unknown;
value = "jeon";
console.log(value) 
value =1;
if(typeof value === "string"){
    console.log(value.toLowerCase()) 
}




var x = 1;

function test() {
    var x = 2;

    if (true) {
        var x = 3;
    }

    console.log(x);
}

test();

console.log(x);