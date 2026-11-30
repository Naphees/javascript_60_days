// JavaScript Object Methods
// We can create methods  in objects

const person ={
    firstName:"Sigma",
    lastName:"King",
    age:25,
    fullName:function(){
        return this.firstName + " " + this.lastName  + " age : " + this.age;

    }

}
console.log(person.fullName)// return function defination
console.log(person.fullName());// call function


//The this keyword
// In an object method, this refers to the object.