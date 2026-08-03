// slice
const fruits = ['apple', 'banana', 'mango', 'orange', 'grape'];
const sliced = fruits.slice(1, 4);
// console.log(sliced);


//  reduce (Optional / Advanced)
let nums = [10, 20, 30, 40, 50];
let sum = nums.reduce((accumulator, ele, inde, arr)=> {
    
    console.log("accumulator-> ", accumulator, "- ele:", ele);
    return accumulator + ele;
}, 0);

console.log(sum);

