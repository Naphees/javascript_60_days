// JavaScript Error




try{
    let x = 15;
    if(x > 10){
        throw "x is too big";
    }else{
        console.log(x)
    }
}catch(err){
    console.log(err)
}finally{
    console.log("code executed");
}