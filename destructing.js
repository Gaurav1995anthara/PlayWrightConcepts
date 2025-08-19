let person = {
    name : 'gaurav',
    age : 20,
    isactive : 'false'
};

let {name , age, isactive} = person;

console.log(name);
console.log(age);
console.log(isactive);

console.log("===========");

let user = {
    name : 'gaurav',
    age : 20,
    isactive : 'false'
};


function getinfo( {name} ){
    console.log(name);
}

getinfo(user)

console.log("-----------");

let user1 = {
    name : 'gaurav',
    age : 20,
    isactive : 'false'
};


function getinfo(data){
    console.log(data.name);
    console.log(data.age);
}

getinfo(user1)
