function pk(){
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            console.log("hey");
            let success = false;
            if(success){
                resolve('good day');
            }else{
                reject('bad day');
            }
        },3000);
    });
}

// pk().then((result) => {
//     console.log(result);
// }).catch((err) => {
//     console.log(err);
// });

try{
let user =  await pk();
console.log(user);
console.log("just form");
}catch(error){
    console.log(error);
}

console.log("============");

async function start(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("starting");
            resolve('hey start');
        }, 5000);
    });
}

async function stop(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("stoping");
            resolve('hey stop');
        }, 3000);
    });
}

async function Inter(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("Inter");
            resolve('hey Inter');
        }, 1000);
    });
}

let res =  start();

let res1 =  stop();

let res2 =  Inter();

let pp  =   Promise.all([res, res1, res2]);
console.log(pp);

console.log('-------------');

async function apis(){
    let res =  await fetch("https://jsonplaceholder.typicode.com/posts/1")
    let body =  await res.json();
    console.log("tielweee" + body.title);
}

apis();


console.log("==============");



function start(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("starting");
            resolve();
        }, 5000);
    });
}

function stop(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("stoping");
            resolve();
        }, 3000);
    });
}

function Inter(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("Inter");
            resolve();
        }, 1000);
    });
}

await start();
await stop();
await Inter();

