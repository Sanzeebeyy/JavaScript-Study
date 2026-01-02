//-----------------------------Funcs in arrays-----------------------------//

console.log("This is for Arrays")
arr = [1,2,3,4]
console.log(arr)
console.log(arr.length)


arr[0] = 10
console.log(arr)

console.log(arr.toString())
console.log(arr.join(" and "))

console.log(arr.pop())

console.log(arr)

arr.push(5)

console.log(arr)

arr1 = [1,2,3,4,5]

console.log(arr1)

arr1.shift()

console.log(arr1)

arr1.unshift(10)

console.log(arr1)

let a1 = [1,2,3]
let a2 = [4,5,6]
let a3 = [7,8,9]

console.log(a1.concat(a2,a3))

arr3 = [1,2,3,4,5]

arr3.splice(0,2,10,20,30) // 0 bata 2ta element remove gar and tyo thau ma 10, 20, 30 add gar

console.log(arr3)

arr3.reverse()

console.log(arr3)

console.log(arr3.slice(0,3))

console.log(arr3)


// ------------------Loops in Arrays---------------------------------------//

let a = [1,45,56,34,23,112,78]

for (let i = 0; i < a.length; i++) {
    const element = a[i];

    console.log(element)
    
}


arr = [10,20,30,40,50]

arr.forEach((value, index, arr) => {
    console.log(`${value} is the ${index+1}th element`)
});


for (const i of arr) {
    console.log(i)
}



//------------------------Map, Reduce and Filter---------------------------//

let arr = [1,2,3,4,5]

const add = (a,b) => {
    return a+b
}

sum = arr.reduce(add)

console.log(sum)
