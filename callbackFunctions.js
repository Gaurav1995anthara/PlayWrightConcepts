
function testdata(callback){
    console.log("testing..");
    callback();
}

testdata( () => {
    console.log("heyy");
})

console.log("---------------");

function btest(callback){
    console.log("btesting");
    let num = 200;
    let finalres = callback(num);
    console.log(finalres);
    let pg = finalres + 1000;
    return pg;
}
let ps = btest( (nums) => {
    console.log(nums);
    let res = nums + 500;
    return res;
})

console.log(ps);


console.log("=====================");


function testdata1(callback){
    console.log("testing 1..");
    callback();
}

function testdata2(callback){
    console.log("testing 2..");
    callback();
}

function testdata3(callback){
    console.log("testing 3..");
    callback();
}

function testdata4(callback){
    console.log("testing 4..");
    callback();
}

testdata4( () => { })
testdata3( () => { })
testdata2( () => { })
testdata1( () => { })


console.log('-------------------------');

function dosome(callback, url){

    console.log(url);

    let finalans = callback('gaurav');
    console.log(finalans);
}

dosome( (name) => {
    let ans = name + 'varma';
    return ans;
}, 'https:\\www.com')