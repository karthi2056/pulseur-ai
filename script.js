// const mypromise=new Promise((resolve)=>{
//     var v1=10
//     if(v1==20){
//         console.log("True")
//     }else{
//         console.log("False")
//     }
// });
async function getData(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
        console.log("delayed time")
        resolve()
        },2000)
    })
}
async function display(){
    console.log("start")
    await getData()
    console.log("end")
}
display()