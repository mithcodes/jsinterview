 const obj = { name: "Mithlesh", age: 22, city: "Indore" };

 for(let key in obj){
    console.log(key, obj[key])
 }


 const arr = ["React", "Redux", "Node"];

for (let skill of arr) {
  console.log(skill);
}


// for…in object ke keys iterate karta hai. Ye mainly objects ke liye use hota hai.

// for…of iterable objects ke values iterate karta hai, jaise arrays, strings, sets, maps