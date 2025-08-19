/**
 * 
 * @param {string} a 
 */
let my = function ram(a){
    console.log('rammmm');
}

my('names');

console.log("=============== call by reference ===========");

function ref(objectss){
    console.log(objectss);
    objectss.phno = 100;
    return objectss;
}

let obj1 = {
    name : 'gv1',
    phno : 99,
    status : 'married'
}

let newans = ref(obj1);
console.log(newans);
console.log(obj1.phno);

// function overloading

function login(){
    if(arguments.length==0){
        console.log("no arg");
    }else if(arguments.length==2){
    console.log(`the first parameter is ${arguments[0]} and second parameter is ${arguments[1]}` );


    }else if(arguments.length==3){

    }else{
        console.log('not valid');
    }
}

login(2,3);