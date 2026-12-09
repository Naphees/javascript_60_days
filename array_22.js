// array method
// Array Delete
const numbers = [1,2,3,33,3,3,5];
delete numbers[0];
console.log(numbers)

/// merging array elments
const num1 = [22,22,22,44];
const total =numbers.concat(num1);
console.log(total)


// JavaScript Array Search 
// 1. indexOf - find index
console.log(total.indexOf(3));// first occurence
console.log(total.lastIndexOf(3));// last occurance

// check element exist or not 
console.log(total.includes(44));


// find element
let first = total.find((value,index,array)=>{
    return value > 18})
    
console.log(first);