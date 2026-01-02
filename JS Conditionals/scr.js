console.log('Hello I am conditional tutorial')

let a = 8

console.log(a+=2)
if(a==8)
    console.log("You can Ride")

else{
    console.log("You cant drive")
}


let b = 10

if(b<10){
    console.log("You are small")
}

else if(b==10 || (b>10 && b<25)){
    console.log("you are young")
}

else{
    console.log("Gay sala")
}
a= 6;
b=8

let c = (a>b)?(a-b):(b-a)
console.log(c)