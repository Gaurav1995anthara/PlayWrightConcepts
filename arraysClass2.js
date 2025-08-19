let a = new Array(5);
console.log(a);
console.log(a.length);
console.log("=======");

let b = 'java is best';
let c = b.split(" ");
console.log(c);
console.log(c[1]); 

let d = 'java_is_great';
let e = d.split('_')
console.log(e);
console.log(d);

let f = 'AaseleniumAaplaywriteAaTeam';
let g = f.split('Aa');
console.log(g);


//slice

let ab = [100,200,300,400,500];
let ab1 = ab.slice(1,3);
console.log(ab1);
console.log(ab);

let bc = [1,2,3,4,5,6,7];
let bc1 = bc.slice(3);
console.log(bc1);
console.log(bc);

let bc2 = bc.slice(-3);
console.log(bc2);

let ab3 = [100,200,300,400,500];
console.log(ab3.slice(1,3));


// splice

let z = [10,20,30,40,50,60];
let z1 = z.splice(2,2);
console.log(z1);
console.log(z);


let zz = [10,20,30,40,50,60];
let zz1 = zz.splice(-3,2,100,200,300,400);
console.log(zz1);
console.log(zz);


let zzz = [10,20,30,40,50,60];
let zzz1 = zzz.splice(-1,0,100);
console.log(zzz1);
console.log(zzz);