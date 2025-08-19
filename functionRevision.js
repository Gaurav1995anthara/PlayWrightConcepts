//basic function
// 0 param function
function test(){
    console.log('hello testing');
    let a = 100;
    let b = 200;
    let c = a + b;
    return c;
}
let test1 = test();
console.log(test1);

console.log('=============================');

//hositing in function
help();
function help(){
    console.log('help me');
}

console.log('-------------------------------');

// parameterized function
/**
 * 
 * @param {Number} a 
 * @param {Number} b 
 * @returns 
 */
function gv(a,b){
    let ans = a + b;
    return ans;
}
let gv1 = gv(10,90);
console.log(gv1);

console.log('------------------');

// param function 
/**
 * 
 * @param {string} a 
 */
function un(a){
    let ans = a.toUpperCase();
    console.log(ans);
    return ans;    
}

let un1 = un('naveen');
console.log(un1);

console.log('--------------------');

// function expression

let ank = function exp(a,b){
    console.log(a + "==" + b);
}
ank(10,20);
console.log(ank.name);
console.log('-----------------');

let exp1 = function apk(a,b){
    let l = a + b;
    return l;
}

let exp2 = exp1(30,40);
console.log(exp2);


// call by reference

function ref(obj){
    console.log(obj);
}

let product = {
    name : 'gv',
    age : 30,
    status : 'active'
}

ref(product);

console.log('--------------');

function ref(obj){
    return obj;
}

let product1 = {
    name : 'gv',
    age : 30,
    status : 'active'
}

let objj = ref(product1);
console.log(objj.name);
console.log(objj.age);
console.log(objj.status);

console.log('=======================');

function ref(obj){
    obj.name = 'sham';
    obj.age = '50';
    console.log(obj.name);
    console.log(obj.age);
    return obj;
}

let product2 = {
    name : 'gv',
    age : 30,
    status : 'active'
}

let objj1 = ref(product2);
console.log(objj1.name);
console.log(objj1.age);
console.log(objj1.status);

console.log('=============================');

let product3 = {
    name : 'gv',
    age : 30,
    status : 'active'
}
console.log(product3.name);
console.log(product3.age);
console.log('ggggggg');

function ref(obj, k){
    obj.name = 'sham';
    obj.age = k;
    console.log(obj.name);
    console.log(obj.age);
    return obj;
}

let objj2 = ref(product3, 600);
console.log(objj2.name);
console.log(objj2.age);
console.log(objj2.status);
console.log('kkkkkk');
console.log(product3.name);
console.log(product3.age);
console.log(product3.status);

console.log('=========================');

// function overloading is not possible in JS

function abhi(){
    console.log('abhii');
}

function abhi(a){
    console.log(a);
}

abhi();    // error

console.log('=====================');

function login(){
    if(arguments.length == 0){
        console.log('0 param');
    }else if(arguments.length == 2){
        
        console.log(`login with : ${arguments[0]} and ${arguments[1]}`);
    }
    
}
login(1,2);

// function with default param

function dp(a = 5,b = 5){
    console.log(a + "---" + b);
}

dp();
dp(10,10);

console.log('-----------');

function dp1(a = 5,b = 5){
    
    let c = a + b + k;
    return c;
}

let dpp = dp1();
console.log(dpp);

console.log('-----------------');


// function without name annynomius

let any = function(){
    console.log('hey');
}
any();


let anyy = function(a,b){

    return a + b;
}

let anss= anyy(2,2);
console.log(anss);

console.log('------------------');

// IIFE   Immediately invoked function expression

(function(){
    console.log('hettt');
})();


let emp = (function(names){
    console.log(names);
    return names;
})('gv');
console.log(emp);

// arrow function

let ar = () => {
    console.log('arrow');
}

ar();

console.log('---------------');

let sum = num => num%2===0;
let ansk = sum(10);
console.log(ansk);

console.log('------------');

let sumn = (a,b) => {
    let c = a + b;
    return c;
}
let res = sumn(200,300);
console.log(res);

console.log('---------------------');

//forEach

let varma = ['gv1','gv2','gv3'];

varma.forEach(ele => {
    console.log(ele);
})


console.log('---------------------------');


//functions inside object
// inside arraow we cannot use this keyword

let pj = {
    name : 'kahi',
    age : 30,
    status : 'active',

    codings : function code(){
        console.log(this.name);
    },

    codeless(){
        console.log(this.age);
    },

    anyfun :function (){
        console.log(this.status);
    },

    arrfun : () => {
        console.log(pj.age);
        return pj.status;
    }
}

pj.codings();
pj.codeless();
pj.anyfun();
let re = pj.arrfun();
console.log(re);


// callback

let summ = () => {
    a + b;
}

function calculatorr(funname, a ,b){
        return funname(a,b);
}

calculatorr(summ, 10, 20);

console.log('---------');


function getdetails(callback){

    console.log('pppp');
    let rr = callback(200);
    console.log(rr);
}

getdetails( (x) => {
    let r = x + 100;
    return r;
})

