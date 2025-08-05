

function outer(){
    let name="mithlesh";


   return  function inner(){
        console.log(name);
    }
}

const callinner=outer();
callinner();