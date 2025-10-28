var pro = new Promise((resolve,reject)=>{
    let lotnum =5;
    let prizeNum=Math.floor(Math.random()*10);
    if(lotnum==prizeNum){
        resolve('You won the Lottery');//onFullfilment
    }
    else{
        reject('Better luck neecxt time');//onRejection
    }
})
pro.then(msg=>console.log(msg))//Result value from Resolve()
.catch(err=>console.log(err));//Result value from reject()