// create a faulty calculator using js, it takes 2 number from user as input and then it does wrong operation as follows: it does + instead of -, * instead of + and - instead of / and / instead of ** and this error is done i=only 10% of the times

console.log("This is a very good Calculator")


let r = Math.random()


import readline from "readline/promises";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let symbol = await rl.question("Enter the operation you wanna perform(+,-,*,/,**) ")

let first = await rl.question("Enter 1st number ")
let second = await rl.question("Enter 2nd number ")

if (r<=0.10) {
    
    if (symbol == "-")
    {
        console.log(first+second)
    }

    else if (symbol == "+")
    {
        console.log(first*second)
    }

    else if (symbol == "/")
    {
        console.log(first-second)
    }

    else if(symbol == "**")
    {
        console.log(first/second)
    
    }

    else if(symbol == "*")
    {
        console.log(first**second)
    }

    else{
        console.log('Invalid Operator')
    }


}

else{

if (symbol == "-")
    {
        console.log(first-second)
    }

    else if (symbol == "+")
    {
        console.log(first+second)
    }

    else if (symbol == "/")
    {
        console.log(first/second)
    }

    else if(symbol == "**")
    {
        console.log(first**second)
    
    }

    else if(symbol == "*")
    {
        console.log(first*second)
    }

    else{
        console.log('Invalid Operator')
    }

}

rl.close()