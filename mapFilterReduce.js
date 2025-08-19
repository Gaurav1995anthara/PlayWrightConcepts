let marks = [85,92,67,78,95,43,88,76,91,82];

let ans = marks.filter(ele => ele > 70)
        .map(ele => ele + 5)
       .reduce((sum,ele) => sum + ele,0) / marks.filter(ele => ele > 70).length;

       console.log(ans);


 console.log('------------');
 
 let price = [25, 60, 15, 80, 35, 120, 45, 90];

 let anss = price.filter(ele => ele <=50)
    .map(ele => ele * 0.9)
    .reduce((sum,ele) => sum + ele, 0);

    console.log(anss);