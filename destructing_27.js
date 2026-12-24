// JavaScript Destructing
// The destructing assignment can unpack objects into variables

const person = {
    firstName:"Simga",
    lastName:"Developer"
}

let {firstName,lastName} = person;
console.log(`${firstName}, ${lastName}`);


// With string
let name = "AlfaBeta";
let [a,b,c,,,,d] = name;
console.log(a,b,c,d);


// With Array
const fruits = ["apple","banana","mango"];
let [f1,,f2] = fruits;
console.log(f1,f2);