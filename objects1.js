//create a object

let a = {
    name : 'gaurav',
    age : 20,
    status : 'active'
}

console.log(a);
let aname = a.name;
console.log(aname);
let aage = a.age;
console.log(aage);
let astatus = a.status = 'inactive';
console.log(astatus);
console.log(a);
delete a.status;
console.log(a);
let asalary = a.salary = 222;
console.log(asalary);
console.log(a);
console.log("============================");
let car = {
    name : 'bmw',
    color : 'black',
    type : 'aser',
    country : 'indo'
}

for(let e in car){
    if(car[e] === 'aser'){
        car.type = 'aser123';
        console.log(e + "----" + car[e]);
    }
    
}

let cars = {
    name : 'bmw',
    color : 'black',
    type : 'aser',
    country : 'indo'
}

for(let b in cars){

    console.log(cars[b]);
}

// cant use for of loop for objects
let cars2 = {
    name : 'bmw',
    color : 'black',
    type : 'aser',
    country : 'indo'
}

for(let cc of cars2){

    console.log(cars2[cc]);
}