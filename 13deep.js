const obj = {
  name: "Mithlesh",
  skills: ["React", "Redux"],
  address: {
    city: "Indore",
    pincode: 452001
  }
};


function depp(obj){
if(obj===null || typeof obj !=="object") return obj;

if(Array.isArray(obj)){
    return obj.map(depp)
}

const newObj={}
for(let key in obj){
    newObj[key]=depp(obj[key])
}

return newObj;

}

const newObj=depp(obj);
console.log(newObj);