function sexist(){
    console.log("call to sexist");

}
function productrec(n){
    if(n==1) return 1;
    return n*productrec(n-1);
}
module.exports={
    sexist,productrec
}