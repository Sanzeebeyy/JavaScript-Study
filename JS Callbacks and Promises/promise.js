console.log("promises")



let promise1 = new Promise((resolve,reject)=>{
    if (Math.random()<0.5) {
        reject("reject 1")
    }
    else{
        setTimeout(() => {
        console.log("Yes done 1")
        resolve("lauda 1")
    }, 2000);
    }
    
})


let promise2 = new Promise((resolve,reject)=>{
    if (Math.random()<0.5) {
        reject("reject 2")
    }
    else{
        setTimeout(() => {
        console.log("Yes done 2")
        resolve("lauda 2")
    }, 3000);
    }
    
})

let promise3 = new Promise((resolve,reject)=>{
    if (Math.random()<0.5) {
        reject("Sreject 3")
    }
    else{
        setTimeout(() => {
        console.log("Yes done 3")
        resolve("lauda 3")
    }, 4000);
    }
    
})



// promise1.then((a)=>{
//     console.log(a)
// }).catch((err)=>{
//     console.log(err)
// })


let promise4 = Promise.allSettled([promise1,promise2,promise3])

promise4.then((a)=>{
    console.log(a)
}).catch((err)=>{
    console.log(err)
})




