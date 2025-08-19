//type 1 to declare array
let a = ['safari','chrome','edge','opera'];
console.log(a);
let len = a.length;
console.log(len);
console.log(a[4]); // undefined
console.log("***********************");
let pj = [];
console.log(pj.length);
console.log("***********************");
let pj1 = [5];
console.log(pj1);
console.log(pj1.length);
console.log("***********************");
// array is dynamic in nature, it can be of any type
let b = ['gv1', 30, 'mangalure', false];
console.log(b);
let len1 = b.length;
console.log(len1);

//type 2 to declare array using array constructore
let c = new Array('pk1', 28 , 'dehhi' , true);
console.log(c);
let len2 = c.length;
console.log(len2);

// type 3 to declare array
let d = Array.of('sham', 20 , 'dehhi' , true)
console.log(d);
let len3 = d.length;
console.log(len3);

//print the array using console.log (here connot do any kind of logic, just print the array)

let e = [10, 20, 30, 40];
console.log(e);

// using for loop

for(let j=0; j<e.length; j++){
    console.log(e[j]);
}

console.log("======");
// using for of loop

for(let k of e){
    console.log(k);
}

console.log("======");
//using for in loop

for(let l in e){
    console.log(l);
}
console.log("======");
// push element to the end of an array
console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
let p = [10, 20, 30, 40];
let res = p.push(50);
console.log(res);
console.log(p);
console.log("======");
//let res1 = p.push(60,70,80);    // doubt
//console.log(res1);
p.push(60,70,80);
console.log(p);

console.log("======");
// remove element from the end of an array

let la = p.pop();
console.log(la);
console.log(p);
console.log("======");

// add element to the starting of an array

let hosa = p.unshift(5);
// console.log(hosa);        // doubt
console.log(p);
p.unshift(29,0,51);
console.log(p);

console.log("======");
// remove element from the starting of an array

let ret1 = p.shift();
console.log(ret1);
console.log(p);
console.log("==========================");

// reverse
let k = [100,200,300,400];
console.log(k.reverse());
console.log(k);
k.reverse();
console.log(k);
let rev1 = k.reverse();
console.log(rev1);
console.log(k);
console.log("======");

// join

let j1 = ['gv1', 'gv2', 'gv3'];
let j2 = ['gv4', 'gv5'];
let j3 = ['gv6', 'gv7'];

console.log(j1.join("|"));
console.log(j1);
j1 = j1.join("-");
console.log(j1);
let ans1 = j2.join("|");
console.log(ans1);

console.log("======");

//spread operator ...  for copying
let sp1 = [1,2,3];
let sp2 = [4,5,6];

let sp3 = [...sp1];
console.log(sp3);

let sp4 = [...sp1, ...sp2];
console.log(sp4);


// concat 
let sp5 = sp1.concat(sp2);
console.log(sp5);

let sp6 = sp1.concat(sp2,sp4);
console.log(sp6);

console.log("#######################");
let kac = [200, 300, 400, 500];
let res2 = kac.push(600);
console.log(kac);
console.log(res2);
let res1 = kac.push(60,70,80);    // doubt
console.log(kac);
console.log(res1);

let pp = [200, 300, 400, 500];
let pp1 = pp.pop();
console.log(pp);
console.log(pp1);

let pk =  [200, 300, 400, 500];
let pk1 = pk.unshift(90,99);
console.log(pk);
console.log(pk1);

let lk =  [200, 300, 400, 500];
let lk1 = lk.shift();
console.log(lk);
console.log(lk1);