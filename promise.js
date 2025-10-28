const count=false;
let countValue  = new Promise(function(resolve,reject){
    if(count){//true
        resolve("There is a count value.")
    }else{//false
        reject("There is no count value.")
    }
});
console.log(countValue);
