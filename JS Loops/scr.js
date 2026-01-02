console.log("I am a tutorial on loops")

let a = 1;

for (let i = 0; i < 10; i++) {
    console.log(i + a)
}

let obj = {
    name: "Sanjib",
    salary: 100000,
    company: "Esewa"

}

for (const key in obj) {

    const element = obj[key];

    console.log(element, key)


}

for (const c of "Sanjeebu") {
    console.log(c)
}


i = 10;
while (i>5) {
    console.log(i)
    i--
}

