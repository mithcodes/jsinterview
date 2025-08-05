 class student{
     constructor(name, std, marks){
      this.name=name;
      this.std=std;
      this.marks=marks;
    }

    intro(){
        return `name of student is ${this.name} and study at ${this.std} and got ${this.marks}`
    }
 }


 const rohan=new student("rohan", 9 , "400");
 console.log(rohan.intro());

 //function constructor

 function student1(name, std, marks){
    this.name=name;
    this.std=std;
    this.marks=marks;
    this.intro=function(){
        return ` name of student is ${this.name} and study in ${this.std} and got marks is  ${this.marks}`
    }

 }

 const mithlesh=new student1("mithlesh", 10, 899);
 console.log(mithlesh.intro());


 const teacher={
    name:"misiri",
    age:80,
    slary:89000,
 }

 console.log(teacher);