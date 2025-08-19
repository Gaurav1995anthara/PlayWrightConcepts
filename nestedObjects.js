let user = {
    name : 'gaurav',
    age : 30,
    address : {
        city : 'bangalore',
        zipcode : 575003
    },
    status : 'active'
}

console.log(user);
console.log(user.name);
console.log(user.address.zipcode);
console.log(user.status);
console.log("===========================");
//convert js to JSON

let jsonuser = JSON.stringify(user);
console.log(jsonuser);

//convert JSON to js

let jsuser = JSON.parse(jsonuser);
console.log(jsuser);

console.log("===========================");

let user1 = {
    name : 'gaurav',
    age : 30,
    address : {
        city : 'bangalore',
        zipcode : 575003
    },
    status : 'active'
}

let per1 = {...user1};
console.log(per1);

console.log("===========================");

let u1 = {
    name : 'shree',
    age : 20
}

let u2 = u1;
console.log(u1);
console.log(u2);

u2.age = 50;

console.log(u1);
console.log(u2);


console.log("===========================");

let u3 = {
    name : 'shree',
    value : 'full',
    age : 20
}

let u3key = Object.keys(u3);
console.log(u3key);

let u3values = Object.values(u3);
console.log(u3values);