// Object display
const person = {
    name:"Sigma",
    age:24

}
console.log(person)
let text = person;
console.log(text)

// this keyword 
// when we use alone this refers to the global object
let name = this;
console.log(name);

// by property name 
console.log(person.name);

// by for .. in loop print keys
for(let x in person){
    console.log(x);
}
// print values
for(let x in person){
    console.log(person[x]);
}

for(let x in person){
    console.log(person.x);// undefined
}
// by Object.values()
const myarray = Object.values(person);
let txt = myarray.toString();
console.log(txt);

// using Object.entries()
for (let [name,value] of Object.entries(person)){
    console.log(name + " : " + value);
}

// using JSON.stringify()
let t = JSON.stringify(person);
console.log(t , typeof t)