const marks={
    value:0,
    add(no){
        this.value+=no;
        return this;
    },

    mul(no){
        this.value*=no;
        return this;
    },

    sub(no){
        this.value-=no;
        return this;
    },

    get(){
        return this.value;
    }
}

const res=marks.add(100).mul(10).add(10).sub(100).get();
console.log(res);

//
