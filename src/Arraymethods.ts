/**
 * 
 * Array stores multiple values of the same type. It is a collection of elements that can be accessed
 *  using an index.
 * 
 * 
 */


let fruits: string[] = ["apple", "banana", "orange"];

//Accessing elements in an array
console.log(`Accessing element at index 1}: ${fruits[1]}`); // banana

for(let fruit of fruits){
  if(fruit === "banana"){
    console.log("Found banana")
    break;
  }
  console.log(fruit)
} // 


//Array methods
fruits.push("grape"); //adding an element to the end of the array
console.log(fruits) // ["apple", "banana", "orange", "grape"]
fruits.pop(); //removing the last element of the array
console.log(fruits) // ["apple", "banana", "orange"]
fruits.unshift("grape"); //adding an element to the beginning of the array
console.log(fruits) // ["grape", "apple", "banana", "orange"]
fruits.shift(); //removing the first element of the array
console.log(fruits) // ["apple", "banana", "orange"]
fruits.splice(1, 3);// removing an element at a specific index
console.log(fruits) // ["apple", "orange"]


//map - creates a new array by applying a function to each element of the original array

let numbers: number[] = [1, 2, 3, 4, 5];

let squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers) // [1, 4, 9, 16, 25]

/**
 * reduce
 * filter
 * find
 */