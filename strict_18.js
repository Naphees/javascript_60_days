//  strict mode   in javascript
// with strict mode , you can not, example use undeclared variable

// example
"use strict";
x = 10; // it given error in browser

console.log(x);
var x;

myfun();// error in browser
function myfun(){
    console.log(`Welcome buddy`);
}