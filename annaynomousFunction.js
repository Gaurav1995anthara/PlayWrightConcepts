let say = function() {
    console.log('hello');
}

say();

console.log('-----------------------------');


let ko = function(a,b){
    let bay1 = a +b;
    return bay1;
}

let ans1 = ko(30,60);
console.log(ans1);


console.log('------');
// similar to static
(function(){
    console.log("goog bbb");
})();

(function(name){
    console.log("jhon" + name);
})('heyy')


let sum = (function(a,b){
    let c = a + b;
    return c;
})(10,20)
console.log(sum);

console.log('-------------');

// arrow with 1 param
let print = () => {
    console.log('printong');
};

print();

// without flower bracket
let print1 = () => console.log('printong');

print1();

// return something

let ans = num =>  num % 2 === 0;

let bool = ans(10);
console.log(bool);

console.log('===');


let pandu = () => {
    console.log("payjam");
}

pandu();

console.log('===');


let Perfor = function(ctc){
    let fin = ctc + 20;
    return fin;
}

let ans2 = Perfor(100);
console.log(ans2);
