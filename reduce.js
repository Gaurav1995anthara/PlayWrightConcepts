let a = [1,2,3,4,5];
let ans = a.reduce((total, num) => total + num, 0);
console.log(ans);

console.log('=============');

let b = [1,2,3,4,5];

let tmul = b.reduce((mul, num) => mul * num , 1)
console.log(tmul);

console.log('-------');

let c = ['hello', 'js', 'playright'];

let res = c.reduce((words,num) => words +' ' + num, '').trim();
console.log(res);

console.log("----------");

let marks = [85, 90, 78, 92, 88];

let avg = marks.reduce((total,ele) => total + ele, 0)/marks.length;
console.log(avg);