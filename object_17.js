// Object constructor function 
// Sometime we need to create many oject with same type

// Example
function Person(first,last,age){
    this.firstName = first;
    this.lastName = last;
    this.age = age;
}

const bro = new Person("sigma","developer",23);
const bro2 = new Person("Alfa","Eng.",20);
console.log(bro, "\n", bro2);