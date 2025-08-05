//  rest operator
//  genrally  takes multiple arugment and make them in form of array and we can treat them as array
function add(...nums){
    return nums.reduce((a,b)=>a+b,0)
}

console.log(add(1,2,3));


// The Spread operator expands an array or object into individual elements.

const arr1=[1,2,3];
const arr2=[4,5];

const combined=[...arr1, ...arr2];
console.log(combined);

let arr3=[2,3,4,5];
console.log(...[arr3]);