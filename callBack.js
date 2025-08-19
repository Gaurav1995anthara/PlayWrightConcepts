
let add = (a,b) => {
    return a+b;
}

let sub = (a,b) => {
    return a-b;
}

let hal1 = function hal(a,b){
    return a + b + a;
}

let cb = function(funname, funname1 ,a, b){
    let ans = funname(a,b)
    let ak= funname1(a,b);
    console.log(ak);
    return ans + 500;

    
}

let fin = cb(hal1,sub,100,200);
console.log(fin);

console.log('$$$$$$$$$$$$$$$$$$$$$$');

let kad = function kadd(c , d){
    return c + d;
}

let cb1 = function(funname,a,b){
   
    let c = 1000;
    let d = 500;

    let result = funname(c,d);

    console.log(result + "," + a + "," + b);
}

cb1(kad,'babu','raju');

console.log("======================");
console.log('===========practicalway=============');

function dosomething(funname, url){
    console.log(url);
    funname();
}

dosomething(() => {
   console.log('heyyyy');
}, "https://www.google.com");


console.log("======================");
console.log('===========practicalway=============');


function dosomething1(funname, url){
    console.log(url);
    let a = 400;
    let b = 400;
    let anss = funname(a,b);
    console.log(anss + "," + url);
}

dosomething1((a,b) => {
    let c = a + b;
    return c;
}, "https://www.google.com");
