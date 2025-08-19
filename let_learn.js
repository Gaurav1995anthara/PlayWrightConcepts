let a = 10;
let c1 = 200;
console.log(a);   //10
let pop = 60;
function gv(){
    console.log(pop);  // 60
   // console.log(a);  // error 
    let a = 20;
    console.log(a);  // if you comment line 4, then output 20
    if(true){
        
      //  console.log(a);  // error
        let a = 30;
        console.log(a);  // if you comment line 8, then output 30

       // console.log(b);  //error
        let b = 50;
        console.log(b);
        console.log(c1); // 200
    }
    console.log(a);  // 20;
}
console.log(a);  // 10
gv();

console.log(a);  // 10


console.log("=======Re-Declaration is not possible===========");
//let temp = 'hey';
//let temp = 'hello';

let gvv;
console.log(gvv);   // undefined

