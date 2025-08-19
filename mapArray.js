let links = ['prime', 'music', 'help', 'doc'];
let res = links.map(ele => 'amazon' + ' ' + ele);
console.log(res);

console.log('=================');

let num = [1,2,3,4,5];
let nums = num.map(ele => ele + 5);
console.log(nums);

console.log('=================');

let words = ['gv','app','kull'];
let wor = words.map(ele => ele.toUpperCase());
console.log(wor);

console.log('=================');

let k = ['amazon', 'prime', 'africa', 'india'];
let rp = k.map(ele => ele.replace(ele[ele.length-1], 'o'));
console.log(rp);