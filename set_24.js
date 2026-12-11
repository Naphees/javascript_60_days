// JavaScript Set
// A  set is a built-in javascript object that stores unique values.

const fruits = new Set(["apple","banana","mango",1,2,4,5,4,4,4])
console.log(fruits);


// set functions
fruits.add("orange");
console.log(fruits);
// set size
console.log(fruits.size)

// check items exist or not 
console.log(fruits.has("apple"));// 

// remove a particular element
fruits.delete('apple')
console.log(fruits)
// remove all items
fruits.clear()
console.log(fruits)