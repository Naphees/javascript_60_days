// What is a Map object:
// A map stores data in key-value pairs, just like an ordinary javascript object.



// Example
const users = new Map();
users.set("name","sigma");
users.set("age",26);
users.set("city","delhi");

// Read all 
console.log(users)


// read specific value
console.log(users.get("name"));


// check is key exists : has()
console.log(users.has("name"));// true

// remove specific properties
users.delete("age");
console.log(users)

// count entries  : size
console.log(users.size);

// loop through a map
for(const [key,value ] of users){
    console.log(key,value);
}

// get only keys
for(const key of users.keys()){
    console.log(key)
}
// get only value
for(const value of users.values()){
    console.log(value)
}

// forEach
users.forEach((key,value)=>{
    console.log(key,value);
})

// clear map
users.clear();
console.log(users);