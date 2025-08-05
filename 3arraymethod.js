 const students = [
  { name: "Abhishek", age: 20, class: "10th" },
  { name: "Sejal", age: 18, class: "12th" },
  { name: "Rohan", age: 19, class: "11th" },
  { name: "Pooja", age: 17, class: "10th" },
  { name: "Aryan", age: 21, class: "12th" },
  { name: "Bittu", age: 22, class: "CA Final" }
];

//foreach method

students.forEach((st, index)=>{
    console.log(st, index);
})

//map method
const ageby=students.map((st)=>{
  return st.age+10;
})

console.log(ageby);

//filter

const filterbyage=students.filter((st)=>st.age>20);
console.log(filterbyage);

//reduce by age

const agereduce=students.reduce((acc, st)=>acc +st.age,0);
console.log(agereduce);


//sort by age

const sortByAge=students.sort((a,b)=>a.age-b.age);
console.log(sortByAge)
//by name

const sortByname=students.sort((a,b)=>a.name.localeCompare(b.name));
console.log(sortByname);