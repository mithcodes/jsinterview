

function flatten(arr){
    let result=[];
    for(let i=0;i<arr.length;i++){
        if(Array.isArray(arr[i])){
                result=result.concat(flatten(arr[i]))
        }else{
            result.push(arr[i])
        }

    }

    return result;
}
const arr=[1,2,3,[3,4,5,[5.6,7]]]
const res=flatten(arr);
console.log(res);


function flat(arr){
    let result=[];
    for(let i=0;i<arr.length;i++){
        if(Array,isArray){
result=result.concat(flat(arr[i]))
        }else{
            result.push(arr[i])
        }
        
    }
}
