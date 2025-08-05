 async function call1(data){
    setTimeout(()=>{
        console.log(data);
    },1000);
 }

 async function call2(data1){
    setTimeout(()=>{
        console.log(data1);
    },1000)
 }

 async function call3(data3){
    setTimeout(()=>{
        console.log(data3);
    },1000);
 }

 async function allCall(){
    const res1=await call2("data from 2");
    console.log(res1)
    const res2=await call1("data from 1")
    console.log(res2);
    const res3=await call3("data from 3");
    console.log(res3);
 }

 allCall();