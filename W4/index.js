// const hello=(name)=>{
//     console.log("Hello"+name);
// }

// hello("Boom")

// const myPromise=new Promise((resolve,reject)=>{
//     const success=true;
//     if(success){
//         resolve("Promise resolved successfully");
//     }else{
//         reject("Promise rejected");
//     }
// })

function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

greet("Yaswanth", () => console.log("Welcome!"));
