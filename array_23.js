// JavaScript  sorting  methods
const numbers = [1,3,4,4,33,11];
 // sort array
console.log(numbers.reverse());// reversed array
console.log(numbers.toReversed());// return new reversed array

const  cars = ["cars","audi","bmw"];
console.log(cars.sort()); // not return new array
console.log(cars.toSorted());// return new array



// Array Rest elements 
// This allows us to desctuct an array and collect the left overs
const arr1 = [1,2,3,4,5];
let a,b,rest;
[a,...rest] = arr1;
console.log(a,"\n",rest);
let c;
[a, b,...c] = [5,3,3,333,3,3];
console.log(b)


// Array spread operator (...)
const arr2 = [2,3,3]

const arr3 = [...arr1, ...arr2];
console.log(arr3)
