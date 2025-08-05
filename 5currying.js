function curr1(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}

const res=curr1(10)(20)(30);
console.log(res);

//infinite

function curr11(a){
    return function(b){
        if(b){
            return curr11(a+b);
        }else {
            return a;
        }
    }
}

const res1=curr11(10)(20)(30)(40)(40)(50)();
console.log(res1);