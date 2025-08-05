function s1(data){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log(data);
            resolve("data for 2");
        },1000)
    })
}

function s2(data){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log(data);
            resolve("data for s3");
        },4000)
    })
}

function s3(data3){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log(data3);
            resolve("promise ended");
        },100)
    })
}

// s1("data for s1")
// .then((res)=>{
//     return s2(res);

// })
// .then((res2)=>{
//     return s3(res2)
// })
// .then((res3)=>{
//     console.log(res3)
// })
// .catch((error)=>{
//     console.log(error)
// })

// 🔹 Promise.all
// Use: Sab promises ek sath run hote hain.

// Resolve: Tab hota hai jab saare promises resolve ho jaate hain.

// Reject: Agar ek bhi promise fail ho gaya → pura ka pura reject.
//phla koi v aa sakta han

// Promise.all([s1("data for s1"),s2("data dor s2"), s3("data for s3")])

// 🔹 Promise.allSettled
// Use: Sab promises ka result dekhna hai chahe wo resolve ho ya reject.

// Resolve: Hamesha ek array deta hai jisme har promise ka {status, value/reason} hota hai.

// Reject: Kabhi nahi hota, hamesha resolve hota hai.

// Promise.allSettled([s1("data for s1"),s2("data dor s2"), s3("data for s3")])

//  Promise.race
// Use: Sabse pehle complete hone wala promise result de deta hai.

// Resolve/Reject: Jo sabse pehle settle hoga (resolve ya reject), wahi return ho jaata hai.

const promsierace=Promise.race([s1("data for 1"), s2("data for 2"), s3("data for 3")]);
console.log(promsierace);


// ⚡ Easy yaad rakhne ka tarika:

// all → sabko resolve hona chahiye.

// allSettled → sabke result bata dega.

// race → jo pehle settle ho (success/fail).

// any → jo pehle success ho.


