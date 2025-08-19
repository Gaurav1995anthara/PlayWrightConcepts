class Obj{

    constructor(name, age, type){
        this.name = name;
        this.age = age;
        this.type = type;
    }
}

let p1 = new Obj('gv1',50,'active');
Object.freeze(p1);
console.log(p1);
p1.name = "gv2";
console.log(p1);

console.log("===============");

class Obj1{

    constructor(name, age, type){
        this.name = name;
        this.age = age;
        this.type = type;
    }
}

let p2 = new Obj1('gv1',50,'active');
Object.seal(p2);
console.log(p2);
p2.name = "gv2";
console.log(p2);
//p2.salary = 2000;
//console.log(p2);
