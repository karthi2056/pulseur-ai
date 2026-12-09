// var v1="Karthi"
// console.log(v1)
// let sum=(a,b)=>console.log(a+b)
// sum(20,10)
let sum =function(){
    console.log(20+20)
}
sum()
console.log("start")
setTimeout(()=>{
    console.log("delayed")
}, 5000)
console.log("end")

const mypromise=new Promise((resolve, reject)=>{
    let orderplaced=true
    if(orderplaced){
        resolve("order placed")
    }else{
        reject("order not placed")
    }
});
mypromise.then((result)=>{
    console.log(result)
}).catch((result)=>{
    console.log(result)
}).finally(()=>{
    console.log("no orders")
});
