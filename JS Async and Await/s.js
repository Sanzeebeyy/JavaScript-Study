// async function getData() {
//     //Get Data From Server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Vayo")
//         }, 3000);
//     })

// }

async function getData() {
    //Get Data From Server
    console.log("loading data")
    let x  = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    let data = await x.json()
    
    //   .then(response => response.json())
    //   .then(json => console.log(json))
    return data
}


async function main(){

    console.log("loading module")

    console.log("do something else")


    console.log("Now we will start to Load Data")

    let data_got = await getData()


    console.log(data_got)

    console.log("process data")

    console.log("another task")
}

main()



// data.then(()=>{

//     console.log(data)

//     console.log("process data")

//     console.log("another task")

// })

