 const student={
    name:"mithlesh",
    age:25,
 }

function intro(ar1, ar2){
    return `${this.name} and ${this.age} ${ar1}  ${ar2} `
 }

 //call

 const res=intro.call(student, 10, "sci");
 console.log(res);

 const res1=intro.apply(student,[10, "sst"]);


 console.log(res1);
 const res3=intro.bind(student,10,"viky")
 console.log(res3());

