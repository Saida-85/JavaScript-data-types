//  Array Power Methods — map, forEach, filter, find

let numbers = [2, 4, 6, 8, 10]

const double = numbers.map((elem) => elem * 2)
// console.log(elem * 2);

console.log(double);


//  foreach: simply iterate loop
let rolls = [10, 20, 15, 35]

rolls.forEach((element, index, arr)=> {
console.log(element, index, arr);
});

// filter 
let price = [100, 200, 300, 400, 500, 600, 700]

let expensiveProducts = price.filter((ele)=>{
    // if(ele >= 500){
    //     return true;
    // }
    // return false;
    return ele >= 500;
});
console.log(expensiveProducts);
// find
let price2 = [100, 200, 300, 400, 501, 500, 600, 700]

let expensiveProduct = price2.find((ele)=> ele >= 500);
console.log(expensiveProduct);
