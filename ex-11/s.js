let a = 50

//-------------UsingRecursion--------------
// function fact(a){
//     if (a == 1 || a == 0){
//         return 1;
//     }
//     else{
//         return a*fact(a-1)
//     }
// }

// console.log(`The factorial of ${a} is ${fact(a)}`)


//-----------Using Array ko function in JS------------------

let arr=[]

for (let i = 1; i <= a; i++){
    arr.push(i)
}

console.log(arr)

const multiply = (a,b) =>{
    return a*b
}

if(a>0)
    console.log(arr.reduce(multiply))

else if (a==0)
    console.log(1)
else 
    console.log("Negative nahala na dost")

// np.arange(1,51,1)