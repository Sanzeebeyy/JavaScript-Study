

let boxes = document.getElementsByClassName("box")

console.log(boxes)

// boxes.forEach((i) => {

//     let r = Math.random()*256
//     let g = Math.random()*256
//     let b = Math.random()*256

//     let p = Math.random()*256
//     let q = Math.random()*256
//     let r2 = Math.random()*256
//     i.style.backgroundColor = `rgb(${r},${g},${b})`
//     i.style.color = `rgb(${p},${q},${r2})`
// });



for (let i = 0; i < boxes.length; i++) {

    let r = Math.random()*256
    let g = Math.random()*256
    let b = Math.random()*256

    let p = Math.random()*256
    let q = Math.random()*256
    let r2 = Math.random()*256


    const e = boxes[i];
    e.style.backgroundColor = `rgb(${r},${g},${b})`
    e.style.color = `rgb(${p},${q},${r2})`
}
