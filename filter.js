let a = [2,11,55,2,66];
let newa = a.filter(ele => ele > 5);
console.log(newa);

console.log('---------');

let b = [1,2,3,4,5,6,7,8,9,10];
let newb = b.filter(ele => ele % 2 == 0);
console.log(newb);

console.log('---------');

let c = [1,2,3,4,5,6,7,8,9,10];
let newc = c.filter(ele => ele >=3 && ele <=7);
console.log(newc);

console.log('---------');

let d = ['prime','amazon','pen','parc','jackson'];
let newd = d.filter(ele => ele.length > 4);
console.log(newd);