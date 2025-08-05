 console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");

//anwer will start-end-promise-timeout

// Start aur End → synchronous (Call Stack).

// Promise → Microtask Queue (runs before setTimeout).

// setTimeout → Macrotask Queue (runs later).


console.log("A");

Promise.resolve().then(() => {
  console.log("B");
  setTimeout(() => console.log("C"), 0);
});

console.log("D"); 
// 
//  answer->A-D-B-C

setTimeout(() => console.log("1"), 0);

Promise.resolve().then(() => console.log("2"));
Promise.resolve().then(() => console.log("3"));

console.log("4");

//4-2-3-1





