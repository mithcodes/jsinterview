let cache={};
function mul(a,b,c){
    let key=`${a} ${b} ${c}`
    if(cache[key]){
        console.log("value from cache")
        return cache[key]
    }

    let result=a*b*c;
    cache[key]=result;
    console.log("calcuated")
    return result;
}

console.log(mul(1,4,5));
console.log(mul(1,4,5));

let obj={}
function memo(a,b,c){
    let key=`${a} ${b} ${c}`
    if(obj[key]){
        return obj[key]
    }
    let result=a+b+c;
    obj[key]=result;
    return obj[key];

}
