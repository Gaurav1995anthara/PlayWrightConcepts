let pk = new Promise((resolve , reject) => {
    console.log("heyyy");
    let success = true;
    if(success){
        resolve('thank you')
    }else{
        reject('no way')
    }
});

pk.then((result) => {
    console.log(result);
}).catch((err) => {
    console.log(err);
});


console.log('-------------');


function arg(x){
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve(x * 2);
        }, 2000);
    });
};

arg(100).then(result => {
    console.log(result);
});

console.log('========');

function startmachine(){
    return new Promise((resolve) =>{
        setTimeout(() => {
            console.log("start coffee");
            resolve('coffee started')
        }, 2000);
    });
}

function waitmachine(){
    return new Promise((resolve) =>{
        setTimeout(() => {
            console.log("wait coffee");
            resolve('coffee not started')
        }, 1000);
    });
}


startmachine().then(result => {
    console.log(result);
}).then(waitmachine).then(result => {
    console.log(result);
});

console.log('----------');



async function waitmachine1(){
    return new Promise((resolve) =>{
        setTimeout(() => {
           console.log("wait coffee111");
            resolve('coffee not started111')
        }, 4000);
    });
}

async function waitmachine2(){
    return new Promise((resolve) =>{
        setTimeout(() => {
           console.log("wait coffee222");
            resolve('coffee not started222')
        }, 2000);
    });
}

let waituser1 =  await waitmachine1();
let waituser2 =  await waitmachine2();

console.log("heyy"  + waituser1);
console.log("heyy11"  + waituser2);

console.log("===");

let data = await Promise.all([waituser1,waituser2]);
console.log(data);
