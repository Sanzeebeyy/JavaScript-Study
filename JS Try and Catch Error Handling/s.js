let a = parseInt(prompt("Enter 1st Number"))

let b = parseInt(prompt("Enter 2nd Number"))

if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("Syntax sahi lekh")
}

console.log("The sum is ",(a+b))