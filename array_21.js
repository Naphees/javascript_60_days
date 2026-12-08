 // Array constructor()

 let x = new Array(1,2,3);
 console.log(x)

 let y = new Array(4);
 console.log(y);// check this , unexpected result
 // don't use array constructor


 // array methods
 let cars = ["audi","bmw","farari"];
 console.log(cars, cars.length); // array length

 console.log(cars.toString());// string with ,
 console.log(cars.at(2));// find element


 console.log(cars.join("*"));// string additon separator

 //pop() and push method
 cars.pop();// remove last item
 console.log(cars)
 // add item in last
 cars.push("Alfa")
 console.log(cars)


 // shift and unshift method
 cars.shift();// remove item from starting
 cars.unshift("alfa car");
 console.log(cars)