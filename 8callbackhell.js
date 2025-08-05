 
 function call1(data1,cb){
    setTimeout(()=>{
        console.log(data1)
        cb(data1);
    },100)
 }

 function call2(data2, cb){
    setTimeout(()=>{
        console.log(data2);
        cb(data2);
    })
 }
 function call3(data3,cb){
setTimeout(()=>{
    console.log(data3);
    cb(data3);
})
 }

 call1("data for callback1",(data)=>{
    console.log(data);
    call2("data for 2",(data)=>{
        console.log(data);
        call3("data for 3",(data)=>{
            console.log(data)
        })
    })
 })