function start1(callback){
    setTimeout( () => {
        console.log('machine started 1');
        callback();
    }, 5000);
}

function start2(callback){
    setTimeout( () => {
        console.log('machine started 2');
        callback();
    }, 4000);
}

function start3(callback){
    setTimeout( () => {
        console.log('machine started 3');
        callback();
    }, 6000);
}

function start4(callback){
    setTimeout( () => {
        console.log('machine started 4');
        callback();
    }, 2000);
}

start1( () => {
    start2( () => {
        start3 ( () => {
            start4( () => {
                console.log("done");
            })
        })
    })
})