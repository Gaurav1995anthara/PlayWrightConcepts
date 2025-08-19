var a = 10;
console.log(a);   //10
var pop = 60;
function gv(){
    console.log(pop);  // 60
    console.log(a);  // hoisting // undefined   
    var a = 20;
    console.log(a);  // 20
  console.log("block 1")
    if(true){
        console.log(a);  // 20
        var a = 30;
        console.log(a);  //30

        console.log(b);  // undefined
        var b = 50;
        console.log(b); // 50
    }
    console.log(a);  // 30
}
console.log(a); // 10
gv();
console.log(a); // 10

console.log(a); // 10
var a = 40;
console.log(a); // 40


console.log("=======Re-Declaration is possible===========");

var temp = 'hey';
var temp = 'hello';
console.log(temp);