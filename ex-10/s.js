// Create a business name generator by combining list of adjectives and shop name and another word


// Crazy amazing fire

// Engine foods garments

// Bros limited hub

let first1 = "Crazy"
let first2 = "Amazing"
let first3 = "Fire"

let sec1 = "Engines"
let sec2 = "Foods"
let sec3 = "Garments"

let th1 = "Bros"
let th2 = "Limited"
let th3 = "Hub"

let p = Math.random()
let q = Math.random()
let r = Math.random()

// console.log(r)

if (r<=0.3){
    first = first1
}

else if(r>0.3 && r<=0.66){
    first = first2
}

else{
    first = first3
}


if (p<=0.3){
    second = sec1
}

else if(p>0.3 && p<=0.66){
    second = sec3
}

else{
    second = sec2
}


if (q<=0.3){
    third = th2
}

else if(q>0.3 && q<=0.66){
    third = th1
}

else{
    third = th3
}

console.log(`The name of your business must be ${first} ${second} ${third}.`)
